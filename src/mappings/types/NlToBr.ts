import { simple } from "../engine.js";

export default simple<string>({
  parse: (text) => text.replace(/(\r\n|\r|\n)/g, "<br />"),
  print: (text) => text,
});
