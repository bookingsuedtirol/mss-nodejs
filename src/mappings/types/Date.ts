import { simple } from "../engine.js";

export default simple<Date>({
  parse: (text) => new Date(text),
  // MSS rejects dates which include a time
  print: (date) => date.toISOString().slice(0, 10),
});
