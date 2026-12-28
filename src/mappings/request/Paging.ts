import type { Paging } from "../../types/request.js";
import { Integer, object } from "../engine.js";

export default object<Paging>({
  start: Integer,
  limit: Integer,
});
