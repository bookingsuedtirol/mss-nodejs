import type { SearchLocation } from "../../types/request.js";
import { Integer, Text, list, object } from "../engine.js";

export default object<SearchLocation>({
  location: list(Integer),
  location_lts: list(Text),
});
