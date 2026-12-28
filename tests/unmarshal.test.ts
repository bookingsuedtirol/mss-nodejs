import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { modifyOutput } from "../src/client.js";
import { Unmarshaller } from "../src/mappings/engine.js";
import responseMappings from "../src/mappings/response/index.js";

const unmarshaller = new Unmarshaller(responseMappings);

const unmarshal = (xml: string): any => {
  const value = unmarshaller.unmarshalString(xml);
  modifyOutput(value);
  return value;
};

const testDir = dirname(fileURLToPath(import.meta.url));

// Snapshot tests against captured MSS responses. Regenerate with
// capture-fixtures.ts + generate-expected.ts when the API output changes.
for (const fixture of readdirSync(join(testDir, "fixtures"))) {
  test(`unmarshals fixture ${fixture}`, () => {
    const xml = readFileSync(join(testDir, "fixtures", fixture), "utf8");
    const expected = JSON.parse(
      readFileSync(
        join(testDir, "expected", fixture.replace(/\.xml$/, ".json")),
        "utf8",
      ),
    );
    assert.deepEqual(JSON.parse(JSON.stringify(unmarshal(xml))), expected);
  });
}

test("a single-item collection still becomes an array", () => {
  const result = unmarshal(
    "<root><result><hotel><id>1</id><pictures><picture><url>https://x.example/a.jpg</url></picture></pictures></hotel></result></root>",
  );
  assert.equal(result.result.hotel.length, 1);
  assert.equal(result.result.hotel[0].pictures.length, 1);
});

test("empty tags become null for strings and omit other types", () => {
  const result = unmarshal(
    "<root><header><result_id/></header><result><hotel><id>1</id><bookable/><stars/></hotel></result></root>",
  );
  assert.equal(result.header.result_id, null);
  const hotel = result.result.hotel[0];
  assert.ok(!("bookable" in hotel));
  assert.ok(!("stars" in hotel));
});

test("empty wrappers omit the property", () => {
  const result = unmarshal(
    "<root><result><hotel><id>1</id><pictures></pictures><gallery/></hotel></result></root>",
  );
  const hotel = result.result.hotel[0];
  assert.ok(!("pictures" in hotel));
  assert.ok(!("gallery" in hotel));
});

test("unknown elements are skipped", () => {
  const result = unmarshal(
    "<root><surprise>1</surprise><header><result_id>abc</result_id></header></root>",
  );
  assert.equal(result.header.result_id, "abc");
  assert.ok(!("surprise" in result));
});

test("decodes numeric, XML and HTML entities", () => {
  const result = unmarshal(
    "<root><result><hotel><id>1</id><name>S&#252;dtirol &#xFC; &amp; &quot;Caf&#xE9;&quot; &copy; &euro; &amp;amp; &unknown;</name></hotel></result></root>",
  );
  assert.equal(
    result.result.hotel[0].name,
    'Südtirol ü & "Café" © € &amp; &unknown;',
  );
});

test("ignores entities declared by the document", () => {
  const result = unmarshal(
    '<!DOCTYPE root [<!ENTITY custom "expanded">]><root><header><result_id>&custom;</result_id></header></root>',
  );
  assert.equal(result.header.result_id, "&custom;");
});

test("parses custom types", () => {
  const result = unmarshal(
    "<root><result><hotel><id>1</id><bookable>1</bookable><informal_mail>0</informal_mail><cin>14:00, 15:00</cin><stars>3.5</stars><description>&lt;p&gt;Hi&lt;/p&gt;&lt;img src='x'&gt;</description></hotel></result></root>",
  );
  const hotel = result.result.hotel[0];
  assert.equal(hotel.bookable, true);
  assert.equal(hotel.informal_mail, false);
  assert.deepEqual(hotel.cin, ["14:00", "15:00"]);
  assert.equal(hotel.stars, 3.5);
  assert.equal(hotel.description, "<p>Hi</p>");
});

test("decodes entities and numeric character references outside CDATA", () => {
  const result = unmarshal(
    "<root><header><result_id>A &amp; B &#228;&#xE4; &amp;#228;</result_id><source><![CDATA[&amp; &#228; stays literal]]></source></header></root>",
  );
  assert.equal(result.header.result_id, "A & B ää &#228;");
  assert.equal(result.header.source, "&amp; &#228; stays literal");
});

test("parses dates into Date objects", () => {
  const result = unmarshal(
    "<root><result><special><valid_start>2026-07-01</valid_start></special></result></root>",
  );
  const date = result.result.special[0].valid_start;
  assert.ok(date instanceof Date);
  assert.equal(date.toISOString(), "2026-07-01T00:00:00.000Z");
});
