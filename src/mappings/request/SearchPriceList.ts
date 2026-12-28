import type { SearchPriceList } from "../../types/request.js";
import { Integer, list, object } from "../engine.js";
import DateValue from "../types/Date.js";

export default object<SearchPriceList>({
  date_from: DateValue,
  date_to: DateValue,
  room_id: list(Integer),
  typ: Integer,
  service: Integer,
});
