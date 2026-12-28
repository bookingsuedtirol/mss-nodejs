import sanitizeHTML from "sanitize-html";
import { simple } from "../engine.js";

export default simple<string>({
  parse: (text) =>
    sanitizeHTML(text.replaceAll("\r\n", "\n"), {
      allowedTags: ["b", "br", "em", "i", "li", "ol", "p", "strong", "u", "ul"],
    }),
  print: (text) => text,
});
