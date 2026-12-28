import wretch from "wretch";
import AbortAddon from "wretch/addons/abort";
import type { Request } from "./index.js";
import { Marshaller, Unmarshaller } from "./mappings/engine.js";
import requestMappings from "./mappings/request/index.js";
import responseMappings from "./mappings/response/index.js";

const api = wretch("https://easychannel.it/mss/mss_service.php")
  .addon(AbortAddon())
  .headers({ "Content-Type": "text/xml" });

/**
 * @throws {MSSError}
 */
const makeMSSRequest = async (
  body: string,
): Promise<{ body: string; httpStatusCode: number }> => {
  try {
    const response = await api
      .headers({ "Content-Length": String(Buffer.byteLength(body)) })
      .post(body)
      .setTimeout(20_000)
      .res();

    return {
      body: await response.text(),
      httpStatusCode: response.status,
    };
  } catch (error) {
    if (error instanceof wretch.WretchError) {
      throw new MSSError({
        httpStatusCode: error.status,
        message: "request failed",
        code: undefined,
      });
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new MSSError({
        httpStatusCode: undefined,
        message: "request timed out",
        code: undefined,
      });
    }

    throw error;
  }
};

// Checked per request rather than in the constructor, so that creating a client
// at startup doesn't crash applications which never send a request.
const assertCredentials = (credentials: Partial<ClientSettings>): void => {
  const missing = (["user", "password", "source"] as const).filter(
    (key) => !credentials[key],
  );

  if (missing.length > 0) {
    throw new Error(
      `Missing MSS credentials: ${missing.join(", ")}. Pass them to the Client constructor or set MSS_USER, MSS_PASSWORD and MSS_SOURCE.`,
    );
  }
};

const marshaller = new Marshaller(requestMappings);
const unmarshaller = new Unmarshaller(responseMappings);

export interface ClientSettings {
  user: string;
  password: string;
  source: string;
}

export class Client {
  readonly #defaultPayload: Request.Root;

  constructor(
    settings: ClientSettings = {
      user: process.env["MSS_USER"]!,
      password: process.env["MSS_PASSWORD"]!,
      source: process.env["MSS_SOURCE"]!,
    },
  ) {
    this.#defaultPayload = {
      version: "2.0",
      header: {
        credentials: settings,
        method: "getHotelList",
      },
      request: {
        search: {
          lang: "de",
        },
      },
    };
  }

  /**
   * @throws {MSSError}
   */
  request = async (callback: (payload: Request.Root) => Request.Root) => {
    const newRequest = callback(structuredClone(this.#defaultPayload));

    assertCredentials(newRequest.header.credentials);

    const requestBody = marshaller.marshalString(newRequest);
    const { body, httpStatusCode } = await makeMSSRequest(requestBody);
    const data = unmarshaller.unmarshalString(body);
    modifyOutput(data);

    const { error } = data.header;
    if (error.code > 0) {
      throw new MSSError({
        httpStatusCode,
        message: error.message,
        code: error.code,
      });
    }

    return data;
  };
}

// Exported for the snapshot generator in tests/, not part of the public API.
export const modifyOutput = (object: any): void => {
  for (const key in object) {
    if (Object.hasOwn(object, key)) {
      // Convert empty strings to null (happens with empty tags <example />)
      if (object[key] === "") {
        object[key] = null;
      }

      if (typeof object[key] === "object") {
        modifyOutput(object[key]);
      }
    }
  }
};

export class MSSError extends Error {
  readonly code: number | undefined;
  readonly httpStatusCode: number | undefined;

  constructor({
    message,
    code,
    httpStatusCode,
  }: {
    message: string;
    code: number | undefined;
    httpStatusCode: number | undefined;
  }) {
    super(message);
    this.name = "MSSError";
    this.code = code;
    this.httpStatusCode = httpStatusCode;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
