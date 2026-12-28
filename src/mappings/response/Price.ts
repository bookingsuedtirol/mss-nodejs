import type { Price } from "../../types/response.js";
import { Decimal, Integer, Text, list, object, wrapped } from "../engine.js";
import HtmlText from "../types/NormalizedHTMLString.js";
import Picture from "./Picture.js";

export default object<Price>({
  price_id: Integer,
  price_typ: Integer,
  title: Text,
  price_title: Text,
  description: HtmlText,
  price_description: Text,
  supplement: Integer,
  price_supplement: Decimal,
  price_ws: Decimal,
  price_bb: Decimal,
  price_hb: Decimal,
  price_fb: Decimal,
  price_ai: Decimal,
  price_amount: Decimal,
  price_value: Decimal,
  price_total: Decimal,
  unit: Integer,
  pictures: wrapped(
    "pictures",
    list(() => Picture),
  ),
  cancel_policy_id: Integer,
  payment_term_id: Integer,
});
