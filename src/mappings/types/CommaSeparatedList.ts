import { simple } from "../engine.js";

// A single element whose text holds a comma separated list.
export default simple<string[]>({
  parse: (text) => text.split(",").map((value) => value.trim()),
  print: (list) => list.join(","),
});
