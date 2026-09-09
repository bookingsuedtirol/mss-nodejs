import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Request } from "../src/index.js";
import { Marshaller } from "../src/mappings/engine.js";
import requestMappings from "../src/mappings/request/index.js";

const marshaller = new Marshaller(requestMappings);

const expectedDir = join(dirname(fileURLToPath(import.meta.url)), "expected");

// The marshaller emits one unindented line, while the expectation files are
// indented to stay readable, so collapse the whitespace between tags before
// comparing. Whitespace inside an element's text is left alone -- which is
// why <note> keeps its newline in request-full.xml.
const expectedRequest = (name: string): string =>
  readFileSync(join(expectedDir, `${name}.xml`), "utf8")
    .replace(/>\s+</g, "><")
    .trim();

const credentials = { user: "u", password: "p", source: "s" };

test("marshals a minimal request", () => {
  const xml = marshaller.marshalString({
    version: "2.0",
    header: { credentials, method: "getHotelList" },
    request: { search: { lang: "de" } },
  });
  assert.equal(xml, expectedRequest("request-minimal"));
});

test("marshals collections, dates and booleans", () => {
  const xml = marshaller.marshalString({
    version: "2.0",
    header: {
      credentials,
      method: "getHotelList",
      paging: { start: 0, limit: 2 },
    },
    request: {
      search: {
        lang: "de",
        id: [9002, 9003],
        search_offer: {
          arrival: new Date("2026-11-08T00:00:00.000Z"),
          departure: new Date("2026-11-11T00:00:00.000Z"),
          service: Request.Board.HalfBoard,
          room: [
            {
              room_seq: 1,
              room_type: Request.RoomType.Room,
              person: [18, 18, 4],
            },
          ],
        },
      },
      options: {
        hotel_details:
          Request.HotelDetails.BasicInfo | Request.HotelDetails.FullDescription,
        get_availability: true,
        get_restrictions: false,
      },
      data: {
        guest: { firstname: "John", lastname: "Doe", newsletter: true },
        note: "line1\nline2",
      },
    },
  });
  assert.equal(xml, expectedRequest("request-full"));
});

test("skips null and undefined properties", () => {
  // null is not assignable to result_id, but callers can still reach here
  const xml = marshaller.marshalString({
    version: "2.0",
    header: { credentials, method: "getHotelList" },
    request: { search: { lang: "de", result_id: null, agent: undefined } },
  } as unknown as Request.Root);
  assert.ok(!xml.includes("result_id"));
  assert.ok(!xml.includes("agent"));
});

test("elements follow mapping order, not object key order", () => {
  const xml = marshaller.marshalString({
    version: "2.0",
    request: { search: { lang: "de" } },
    header: { method: "getHotelList", credentials },
  });
  assert.ok(xml.indexOf("<header>") < xml.indexOf("<request>"));
  assert.ok(xml.indexOf("<credentials>") < xml.indexOf("<method>"));
});

test("rejects a scalar for a collection property", () => {
  assert.throws(() =>
    marshaller.marshalString({
      version: "2.0",
      header: { credentials, method: "getHotelList" },
      // a scalar where the mapping declares a list, which the types forbid
      request: { search: { lang: "de", id: 9002 } },
    } as unknown as Request.Root),
  );
});

test("escapes XML special characters and keeps non-ASCII text", () => {
  const xml = marshaller.marshalString({
    version: "2.0",
    header: { credentials, method: "createInquiry" },
    request: {
      search: { lang: "de" },
      data: {
        guest: { firstname: "A & B", lastname: "<Sons>" },
        note: 'quotes "stay" verbatim, uemlaut ü',
      },
    },
  });
  assert.ok(xml.includes("<firstname>A &amp; B</firstname>"));
  assert.ok(xml.includes("<lastname>&lt;Sons&gt;</lastname>"));
  assert.ok(xml.includes('<note>quotes "stay" verbatim, uemlaut ü</note>'));
});
