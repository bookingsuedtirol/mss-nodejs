import type { Details } from "../../types/request.js";
import { list, object } from "../engine.js";
import ExtraPrice from "./ExtraPrice.js";

export default object<Details>({
  extra_price: list(() => ExtraPrice),
});
