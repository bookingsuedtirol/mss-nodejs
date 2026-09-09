import type { Paging } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<Paging>({
  count: Integer,
  total: Integer,
});
