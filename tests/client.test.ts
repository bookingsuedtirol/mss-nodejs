import assert from "node:assert/strict";
import { test } from "node:test";
import { Client, MSSError } from "../src/index.js";

test("exports MSSError", () => {
  const error = new MSSError({
    message: "Authentication Error",
    code: 2,
    httpStatusCode: 200,
  });
  assert.ok(error instanceof Error);
  assert.equal(error.name, "MSSError");
  assert.equal(error.code, 2);
});

test("rejects requests without credentials", async () => {
  const client = new Client({ user: "u", password: "", source: "" });
  await assert.rejects(
    client.request((req) => req),
    /Missing MSS credentials: password, source\./,
  );
});
