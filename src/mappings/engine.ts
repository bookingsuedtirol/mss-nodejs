import {
  COMMON_HTML,
  CURRENCY,
  ENTITY_ACTION,
  EntityDecoder,
} from "@nodable/entities";
import { XMLParser } from "fast-xml-parser";

// Mappings describe how an XML document relates to the typed request and
// response interfaces. Each mapping is checked against the interface it
// describes, so a misspelled field, a wrong value type or a scalar/array
// mismatch is a compile error instead of a runtime surprise.
//
// Semantics carried over from the previous jsonix-based implementation:
// - unknown XML elements are skipped
// - blank text yields null for every simple type except plain text
// - null and undefined properties are omitted when marshalling
// - inside a wrapper element every child element is read, whatever its name
// - repeated elements for a scalar field keep the last non-null value

export interface SimpleMapping<T> {
  readonly kind: "simple";
  /** Whether blank element text unmarshals to null rather than through parse. */
  readonly blankIsNull: boolean;
  parse(text: string): T;
  print(value: T): string;
}

export interface ObjectMapping<T> {
  readonly kind: "object";
  readonly fields: FieldMap<T>;
}

export interface ListMapping<T> {
  readonly kind: "list";
  readonly item: Field<T>;
}

export interface WrappedMapping<T> {
  readonly kind: "wrapped";
  readonly wrapper: string;
  readonly inner: Field<T>;
}

export type Mapping<T> =
  | SimpleMapping<T>
  | ObjectMapping<T>
  | WrappedMapping<T>
  | (T extends readonly (infer I)[] ? ListMapping<I> : never);

/** Object mappings are referenced through a thunk so cycles resolve lazily. */
export type Field<T> = Mapping<T> | (() => Mapping<T>);

export type FieldMap<T> = { [K in keyof T]?: Field<NonNullable<T[K]>> };

export interface Document<T> {
  readonly elementName: string;
  readonly mapping: Field<T>;
}

export const object = <T>(fields: FieldMap<T>): ObjectMapping<T> => ({
  kind: "object",
  fields,
});

export const list = <T>(item: Field<T>): ListMapping<T> => ({
  kind: "list",
  item,
});

export const wrapped = <T>(
  wrapper: string,
  inner: Field<T>,
): WrappedMapping<T> => ({ kind: "wrapped", wrapper, inner });

export const document = <T>(
  elementName: string,
  mapping: Field<T>,
): Document<T> => ({ elementName, mapping });

export const simple = <T>(spec: {
  parse: (text: string) => T;
  print: (value: T) => string;
  blankIsNull?: boolean;
}): SimpleMapping<T> => ({
  kind: "simple",
  blankIsNull: spec.blankIsNull ?? true,
  parse: spec.parse,
  print: spec.print,
});

const ensureNumber = (value: number, type: string): number => {
  if (Number.isNaN(value)) {
    throw new Error(`Value [${String(value)}] is not a valid ${type}`);
  }
  return value;
};

export const Text = simple<string>({
  parse: (text) => text,
  print: (value) => value,
  blankIsNull: false,
});

// Element text for a field typed as a union of string literals. The text is
// asserted, not validated, which is what the previous implementation did too.
export const textAs = <T extends string>(): SimpleMapping<T> =>
  simple<T>({
    parse: (text) => text as T,
    print: (value) => value,
    blankIsNull: false,
  });

export const Integer = simple<number>({
  parse: (text) => {
    const value = ensureNumber(Number(text), "Integer");
    if (!Number.isInteger(value)) {
      throw new Error(`Value [${text}] is not a valid Integer`);
    }
    return value;
  },
  print: (value) => {
    if (!Number.isInteger(value)) {
      throw new Error(`Value [${String(value)}] is not a valid Integer`);
    }
    return String(value);
  },
});

export const Decimal = simple<number>({
  parse: (text) => ensureNumber(Number(text), "Decimal"),
  print: (value) => String(ensureNumber(value, "Decimal")),
});

export const Double = simple<number>({
  parse: (text) => {
    if (text === "INF") return Infinity;
    if (text === "-INF") return -Infinity;
    if (text === "NaN") return NaN;
    return ensureNumber(Number(text), "Double");
  },
  print: (value) => {
    if (value === Infinity) return "INF";
    if (value === -Infinity) return "-INF";
    return String(value);
  },
});

// The public API is generic; the walkers below work on these erased shapes.
type AnyMapping =
  | SimpleMapping<unknown>
  | { kind: "object"; fields: Record<string, AnyField> }
  | { kind: "list"; item: AnyField }
  | { kind: "wrapped"; wrapper: string; inner: AnyField };
type AnyField = AnyMapping | (() => AnyMapping);

const deref = (field: AnyField): AnyMapping =>
  typeof field === "function" ? field() : field;

const erase = <T>(field: Field<T>): AnyField => field as unknown as AnyField;

const toArray = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [value];

const isBlank = (text: string): boolean => text.trim().length === 0;

const isNode = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

// MSS sends numeric references (&#228;) and common HTML entities in
// addition to the few named entities which XML predefines.
export const entityDecoder = new EntityDecoder({
  namedEntities: { ...COMMON_HTML, ...CURRENCY },
  // MSS never declares its own entities, so rule out entity expansion attacks
  onInputEntity: () => ENTITY_ACTION.BLOCK,
});

export class Unmarshaller<T> {
  readonly #document: Document<T>;
  readonly #parser = new XMLParser({
    ignoreAttributes: true,
    ignoreDeclaration: true,
    ignorePiTags: true,
    parseTagValue: false,
    trimValues: false,
    entityDecoder,
  });

  constructor(document: Document<T>) {
    this.#document = document;
  }

  unmarshalString(xml: string): T {
    const parsed = this.#parser.parse(xml) as Record<string, unknown>;
    const root = parsed[this.#document.elementName];
    if (root === undefined) {
      throw new Error(
        `Element [${this.#document.elementName}] not found in document`,
      );
    }
    return this.#read(root, deref(erase(this.#document.mapping))) as T;
  }

  #read(node: unknown, mapping: AnyMapping): unknown {
    if (mapping.kind === "object") {
      const result: Record<string, unknown> = {};
      if (!isNode(node)) {
        return result;
      }
      for (const [key, field] of Object.entries(mapping.fields)) {
        this.#readField(node, key, deref(field), result);
      }
      return result;
    }

    if (mapping.kind === "simple") {
      // An element mapped to a simple type never has children, so a
      // non-string node can only mean an empty or whitespace-only element.
      const text = typeof node === "string" ? node : "";
      if (!mapping.blankIsNull) {
        return mapping.parse(text);
      }
      return isBlank(text) ? null : mapping.parse(text);
    }

    // list and wrapped only occur as fields, handled in #readField
    throw new Error(`Unexpected ${mapping.kind} mapping outside of a field`);
  }

  #readField(
    node: Record<string, unknown>,
    key: string,
    mapping: AnyMapping,
    result: Record<string, unknown>,
  ): void {
    if (mapping.kind === "wrapped") {
      const wrapper = node[mapping.wrapper];
      if (wrapper === undefined) {
        return;
      }
      const inner = deref(mapping.inner);
      const item = inner.kind === "list" ? deref(inner.item) : inner;

      const values: unknown[] = [];
      for (const occurrence of toArray(wrapper)) {
        if (!isNode(occurrence)) {
          continue;
        }
        // every child element belongs to the wrapper, whatever it is named
        for (const [childName, child] of Object.entries(occurrence)) {
          if (childName === "#text") {
            continue;
          }
          for (const value of toArray(child)) {
            values.push(this.#read(value, item));
          }
        }
      }

      if (values.length === 0) {
        return;
      }
      result[key] = inner.kind === "list" ? values : values[0];
      return;
    }

    const raw = node[key];
    if (raw === undefined) {
      return;
    }

    if (mapping.kind === "list") {
      const item = deref(mapping.item);
      result[key] = toArray(raw).map((value) => this.#read(value, item));
      return;
    }

    for (const value of toArray(raw)) {
      const read = this.#read(value, mapping);
      if (read !== null) {
        result[key] = read;
      }
    }
  }
}

// Only & and < must be escaped in element text; > is escaped by convention,
// and quotes need no escaping outside of attributes, which MSS does not use.
const escapeText = (text: string): string =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const element = (name: string, content: string): string =>
  content === "" ? `<${name}/>` : `<${name}>${content}</${name}>`;

export class Marshaller<T> {
  readonly #document: Document<T>;

  constructor(document: Document<T>) {
    this.#document = document;
  }

  marshalString(value: T): string {
    return this.#write(
      this.#document.elementName,
      value,
      deref(erase(this.#document.mapping)),
    );
  }

  #write(name: string, value: unknown, mapping: AnyMapping): string {
    if (mapping.kind === "simple") {
      return element(name, escapeText(mapping.print(value)));
    }

    if (mapping.kind === "object") {
      let content = "";
      for (const [key, field] of Object.entries(mapping.fields)) {
        const fieldValue = (value as Record<string, unknown>)[key];
        if (fieldValue === undefined || fieldValue === null) {
          continue;
        }
        content += this.#writeField(key, fieldValue, deref(field));
      }
      return element(name, content);
    }

    throw new Error(`Unexpected ${mapping.kind} mapping outside of a field`);
  }

  #writeField(key: string, value: unknown, mapping: AnyMapping): string {
    if (mapping.kind === "wrapped") {
      return element(
        mapping.wrapper,
        this.#writeField(key, value, deref(mapping.inner)),
      );
    }

    if (mapping.kind === "list") {
      if (!Array.isArray(value)) {
        throw new Error(`Field [${key}] requires an array value`);
      }
      const item = deref(mapping.item);
      return value.map((entry) => this.#write(key, entry, item)).join("");
    }

    return this.#write(key, value, mapping);
  }
}
