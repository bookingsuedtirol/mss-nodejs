import type { ExtraPrice } from "../../types/request.js";
import { Decimal, Integer, object } from "../engine.js";

export default object<ExtraPrice>({
  price_id: Integer,
  price_amount: Decimal,
});
