import type { SearchSpecial } from "../../types/request.js";
import { Integer, list, object } from "../engine.js";
import DateValue from "../types/Date.js";
import Validity from "./Validity.js";

export default object<SearchSpecial>({
  offer_id: list(Integer),
  date_from: DateValue,
  date_to: DateValue,
  theme: Integer,
  validity: () => Validity,
  typ: Integer,
  premium: Integer,
});
