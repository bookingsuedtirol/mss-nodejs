/**
 * Turns a captured MSS response into a committable fixture.
 *
 * The fixtures land in a public repository, so every response is redacted
 * and shrunk before it is written:
 * - redact() replaces the text of elements known to carry identifying data,
 *   keyed by element name so no real value is ever named in this file
 * - shrink() prunes runs of repeated siblings down to the items needed to
 *   keep covering every element name in the run
 * Both work on the parse tree, so the result is still valid MSS XML.
 */
import { XMLParser } from "fast-xml-parser";

// The demo hotel every scenario asks for; querying it keeps other
// properties' data out of the fixtures entirely.
export const DEMO_HOTEL_ID = 9002;

// fast-xml-parser's preserveOrder shape: one key per node, children in order.
type OrderedNode = Record<string, unknown>;

const tagOf = (node: OrderedNode): string => Object.keys(node)[0]!;

const childrenOf = (node: OrderedNode): OrderedNode[] =>
  node[tagOf(node)] as OrderedNode[];

const isText = (node: OrderedNode): boolean => tagOf(node) === "#text";

// Free text that must survive redaction as HTML, so the fixtures keep
// exercising the sanitizing and newline-normalizing custom types.
const HTML_PLACEHOLDER =
  "<p><strong>Example</strong> description</p>\r\n<p>Second paragraph</p><img src='x'>";

// Placeholders by element name. Anything identifying is listed here rather
// than matched by value, so this file never repeats a real name or address.
const placeholders: Record<string, string | ((index: number) => string)> = {
  // hotel identity, contact and address
  name: "Example Hotel",
  street: "Example Street 1",
  zip: "00100",
  city: "Example City",
  email: "info@example.com",
  phone: "+39 0471 000000",
  fax: "+39 0471 000001",
  web: "https://www.example.com",
  url_streetview: "https://www.example.com/streetview",
  iban: "IT60X0542811101000000123456",
  swift: "ABCDITXX",
  // location taxonomy and coordinates
  name_area: "Example Area",
  name_city: "Example City",
  name_community: "Example Community",
  name_region: "Example Region",
  latitude: "46.5",
  longitude: "11.35",
  // opaque identifiers and account internals
  result_id: "0".repeat(32),
  source: "example",
  source_id: "0",
  id_lts: "0".repeat(32),
  room_lts_id: "0".repeat(32),
  owner_id: "0",
  id_gog: "0",
  channel_id: "example",
  // free text and third-party media credits
  title: "Example Title",
  headline: HTML_PLACEHOLDER,
  description: HTML_PLACEHOLDER,
  copyright: "Example Copyright",
  note: "Example note",
  room_code: "EXAMPLE",
  url: "https://www.example.com/image.jpg",
};

// Entries here win over the table above when the element's parent matches.
// Element names are not unique across the schema — <time> is the server
// timing in a header but an image timestamp in a picture — so anything
// ambiguous belongs here rather than in the table above. A placeholder that
// does not fit its mapped type makes generate-expected.ts throw.
const placeholdersByParent: Record<
  string,
  Record<string, string | ((index: number) => string)>
> = {
  header: { time: "1.00 ms" },
  hotel: { id: (index) => String(DEMO_HOTEL_ID + index) },
  bank: { name: "Example Account" },
  picture: { name: "Example Picture", time: "0" },
  picture_group: { name: "Example Picture Group" },
  paging: { total: "100" },
  rate_limit: { limit: "1000/60", remaining: "999", reset: "60" },
};

// The public MSS taxonomy: keeping these readable costs nothing, and shows
// the mappings resolving real values.
const taxonomyParents = new Set(["feature", "theme"]);

// Emptied wholesale: MSS debug output reports backend cache and timing
// internals. The element itself stays, as unmapped-element coverage.
const prunedSubtrees = new Set(["debug"]);

const redact = (
  nodes: OrderedNode[],
  parentTag: string,
  counters: Map<string, number>,
): void => {
  for (const node of nodes) {
    const tag = tagOf(node);
    if (isText(node)) {
      continue;
    }

    if (prunedSubtrees.has(tag)) {
      node[tag] = [];
      continue;
    }

    const children = childrenOf(node);
    const textOnly = children.every(isText);
    // Recurse into anything with element children; never replace a subtree.
    if (!textOnly) {
      redact(children, tag, counters);
      continue;
    }

    // Empty elements stay empty: the tests rely on them for null handling.
    const text = children.map((child) => String(child["#text"])).join("");
    if (text.trim() === "" || taxonomyParents.has(parentTag)) {
      continue;
    }

    const placeholder =
      placeholdersByParent[parentTag]?.[tag] ?? placeholders[tag];
    if (placeholder === undefined) {
      continue;
    }

    const key = `${parentTag}>${tag}`;
    const index = counters.get(key) ?? 0;
    counters.set(key, index + 1);
    node[tag] = [
      {
        "#text":
          typeof placeholder === "function" ? placeholder(index) : placeholder,
      },
    ];
  }
};

const collectTags = (node: OrderedNode, into: Set<string>): void => {
  const tag = tagOf(node);
  if (tag === "#text") {
    return;
  }
  into.add(tag);
  for (const child of childrenOf(node)) {
    collectTags(child, into);
  }
};

// Keeps the first item plus any later item contributing an unseen element
// name, so pruning a run can never drop coverage of a mapped element.
const pickCoveringItems = (run: OrderedNode[]): OrderedNode[] => {
  if (run.length <= 2) {
    return run;
  }
  const seen = new Set<string>();
  const kept: OrderedNode[] = [];
  for (const item of run) {
    const tags = new Set<string>();
    collectTags(item, tags);
    if (kept.length === 0 || [...tags].some((tag) => !seen.has(tag))) {
      kept.push(item);
      for (const tag of tags) {
        seen.add(tag);
      }
    }
  }
  // Keep at least two, so collections stay recognizable as arrays.
  while (kept.length < 2) {
    kept.push(run[kept.length]!);
  }
  return kept;
};

const shrink = (nodes: OrderedNode[]): OrderedNode[] => {
  const hasElements = nodes.some((node) => !isText(node));
  const significant = hasElements
    ? nodes.filter((node) => !isText(node) || String(node["#text"]).trim())
    : nodes;

  const out: OrderedNode[] = [];
  let index = 0;
  while (index < significant.length) {
    const tag = tagOf(significant[index]!);
    const run: OrderedNode[] = [];
    while (index < significant.length && tagOf(significant[index]!) === tag) {
      run.push(significant[index]!);
      index++;
    }
    for (const item of tag === "#text" ? run : pickCoveringItems(run)) {
      if (tag !== "#text") {
        item[tag] = shrink(childrenOf(item));
      }
      out.push(item);
    }
  }
  return out;
};

const escapeText = (text: string): string =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    // a literal carriage return would be normalized away by any XML parser
    .replaceAll("\r", "&#13;");

const serialize = (nodes: OrderedNode[], depth = 0): string => {
  const indent = "  ".repeat(depth);
  let out = "";
  for (const node of nodes) {
    const tag = tagOf(node);
    if (isText(node)) {
      continue;
    }
    const children = childrenOf(node);
    if (children.length === 0) {
      out += `${indent}<${tag} />\n`;
    } else if (children.every(isText)) {
      const text = children.map((child) => String(child["#text"])).join("");
      out += `${indent}<${tag}>${escapeText(text)}</${tag}>\n`;
    } else {
      out += `${indent}<${tag}>\n${serialize(children, depth + 1)}${indent}</${tag}>\n`;
    }
  }
  return out;
};

const parser = new XMLParser({
  preserveOrder: true,
  ignoreAttributes: true,
  ignoreDeclaration: true,
  ignorePiTags: true,
  parseTagValue: false,
  trimValues: false,
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- the replacement needs an extra dependency
  htmlEntities: true,
});

export const toFixture = (xml: string): string => {
  const tree = parser.parse(xml) as OrderedNode[];
  redact(tree, "", new Map());
  return `<?xml version="1.0" encoding="utf-8"?>\n${serialize(shrink(tree))}`;
};
