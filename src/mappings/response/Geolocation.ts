import type { Geolocation } from "../../types/response.js";
import { Double, object } from "../engine.js";

export default object<Geolocation>({
  latitude: Double,
  longitude: Double,
  altitude: Double,
  distance: Double,
});
