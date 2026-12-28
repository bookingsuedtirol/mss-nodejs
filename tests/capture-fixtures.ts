/**
 * Captures real MSS API responses as XML fixtures (read-only methods only).
 * Requires MSS_USER/MSS_PASSWORD/MSS_SOURCE in .env.
 * Run from the repo root: npx tsx tests/capture-fixtures.ts
 *
 * Responses are redacted and shrunk by toFixture() before being written.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { Request } from "../src/index.js";
import { Marshaller } from "../src/mappings/engine.js";
import requestMappings from "../src/mappings/request/index.js";
import { DEMO_HOTEL_ID, toFixture } from "./fixture-xml.js";

dotenv.config();

const marshaller = new Marshaller(requestMappings);

const fixtureDir = join(dirname(fileURLToPath(import.meta.url)), "fixtures");
mkdirSync(fixtureDir, { recursive: true });

const credentials = {
  user: process.env["MSS_USER"]!,
  password: process.env["MSS_PASSWORD"]!,
  source: process.env["MSS_SOURCE"]!,
};

// English, so the taxonomy the fixtures keep (feature and theme titles)
// reads in the same language as the rest of the repository.
const base = (method: Request.Header["method"]): Request.Root => ({
  version: "2.0",
  header: { credentials, method },
  request: { search: { lang: "en" } },
});

// Every flag of a details bitmask, so a scenario keeps asking for all of
// them as the enum grows. The flag type carries through to the return type.
const allFlags = <T extends number>(flags: Record<string, string | T>): T =>
  Object.values(flags).reduce<number>(
    (all, flag) => (typeof flag === "number" ? all | flag : all),
    0,
  ) as T;

const scenarios: Record<string, () => Request.Root> = {
  "hotel-list-basic": () => {
    const r = base("getHotelList");
    r.header.paging = { start: 0, limit: 3 };
    return r;
  },
  "hotel-list-full-details": () => {
    const r = base("getHotelList");
    r.request.search.id = [DEMO_HOTEL_ID];
    r.request.options = { hotel_details: allFlags(Request.HotelDetails) };
    return r;
  },
  "hotel-list-offers": () => {
    const r = base("getHotelList");
    r.request.search.id = [DEMO_HOTEL_ID];
    const arrival = new Date();
    arrival.setUTCHours(0, 0, 0, 0);
    arrival.setDate(arrival.getDate() + 60);
    const departure = new Date(arrival);
    departure.setDate(departure.getDate() + 3);
    r.request.search.search_offer = {
      arrival,
      departure,
      service: 0 as never,
      room: [
        { room_seq: 1, room_type: Request.RoomType.All, person: [18, 18] },
      ],
    };
    r.request.options = {
      offer_details: allFlags(Request.OfferDetails),
      get_availability: true,
      get_restrictions: true,
      get_roomdetails: true,
    };
    return r;
  },
  "special-list": () => {
    const r = base("getSpecialList");
    r.header.paging = { start: 0, limit: 5 };
    r.request.search.id = [DEMO_HOTEL_ID];
    r.request.search.search_special = {
      typ: Request.SearchSpecialType.Packages,
    };
    r.request.options = { special_details: allFlags(Request.SpecialDetails) };
    return r;
  },
  "room-list": () => {
    const r = base("getRoomList");
    r.request.search.id = [DEMO_HOTEL_ID];
    r.request.options = { room_details: allFlags(Request.RoomDetails) };
    return r;
  },
  "price-list": () => {
    const r = base("getPriceList");
    r.request.search.id = [DEMO_HOTEL_ID];
    const date_from = new Date();
    date_from.setUTCHours(0, 0, 0, 0);
    const date_to = new Date(date_from);
    date_to.setDate(date_to.getDate() + 90);
    r.request.search.search_pricelist = {
      date_from,
      date_to,
      typ: Request.SearchSpecialType.PriceLists,
    };
    r.request.options = {
      pricelist_details: allFlags(Request.PriceListDetails),
    };
    return r;
  },
  "hotel-pictures": () => {
    const r = base("getHotelPictures");
    r.request.search.id = [DEMO_HOTEL_ID];
    return r;
  },
  "hotel-picture-groups": () => {
    const r = base("getHotelPictureGroups");
    r.request.search.id = [DEMO_HOTEL_ID];
    return r;
  },
};

for (const [name, build] of Object.entries(scenarios)) {
  const body = marshaller.marshalString(build());
  const response = await fetch("https://easychannel.it/mss/mss_service.php", {
    method: "POST",
    headers: {
      "Content-Type": "text/xml",
      "Content-Length": String(Buffer.byteLength(body)),
    },
    body,
  });
  const xml = toFixture(await response.text());
  const errorCode = /<code>(\d+)<\/code>/.exec(xml)?.[1] ?? "?";
  writeFileSync(join(fixtureDir, `${name}.xml`), xml);
  console.log(
    `${name}: http ${response.status}, error code ${errorCode}, ${xml.length} bytes`,
  );
}
