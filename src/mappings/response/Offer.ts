import type { Offer } from "../../types/response.js";
import { Integer, Text, list, object, wrapped } from "../engine.js";
import HtmlText from "../types/NormalizedHTMLString.js";
import Picture from "./Picture.js";
import Theme from "./Theme.js";

export default object<Offer>({
  offer_id: Integer,
  offer_gid: Integer,
  offer_base_id: Integer,
  offer_typ: Integer,
  offer_show: Integer,
  offer_title: Text,
  title: Text,
  offer_description: Text,
  description: HtmlText,
  pictures: wrapped(
    "pictures",
    list(() => Picture),
  ),
  themes: wrapped(
    "themes",
    list(() => Theme),
  ),
});
