import { simple } from "../engine.js";

export default simple<boolean>({
  parse: (text) => text === "1",
  print: (value) => {
    if (typeof value !== "boolean") {
      throw new Error(`Value [${String(value)}] is not a boolean`);
    }
    return value ? "1" : "0";
  },
});
