import type { Matching } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<Matching>({
  id_bok: Integer,
  id_exp: Integer,
  id_htl: Integer,
  id_hrs: Integer,
  id_gog: Integer,
  id_lau: Integer,
});
