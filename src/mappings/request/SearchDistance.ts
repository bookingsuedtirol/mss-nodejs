import type { SearchDistance } from "../../types/request.js";
import { Double, Integer, object } from "../engine.js";

export default object<SearchDistance>({
  latitude: Double,
  longitude: Double,
  radius: Integer,
});
