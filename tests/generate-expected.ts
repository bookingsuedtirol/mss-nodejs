/**
 * Regenerates tests/expected/*.json from tests/fixtures/*.xml using the
 * client's unmarshalling pipeline. Run after recapturing fixtures.
 * Run from the repo root: npx tsx tests/generate-expected.ts
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { modifyOutput } from "../src/client.js";
import { Unmarshaller } from "../src/mappings/engine.js";
import responseMappings from "../src/mappings/response/index.js";

const unmarshaller = new Unmarshaller(responseMappings);

const testDir = dirname(fileURLToPath(import.meta.url));
const fixtureDir = join(testDir, "fixtures");
const expectedDir = join(testDir, "expected");
mkdirSync(expectedDir, { recursive: true });

for (const fixture of readdirSync(fixtureDir).filter((f) =>
  f.endsWith(".xml"),
)) {
  const xml = readFileSync(join(fixtureDir, fixture), "utf8");
  const value = unmarshaller.unmarshalString(xml);
  modifyOutput(value);
  const target = join(expectedDir, `${basename(fixture, ".xml")}.json`);
  writeFileSync(target, `${JSON.stringify(value, null, 2)}\n`);
  console.log(`wrote ${target}`);
}
