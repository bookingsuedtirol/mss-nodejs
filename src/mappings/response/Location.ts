import type { Location } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<Location>({
  id_city: Integer,
  id_community: Integer,
  id_region: Integer,
  id_area: Integer,
});
