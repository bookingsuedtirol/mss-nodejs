import type { LocationName } from "../../types/response.js";
import { Text, object } from "../engine.js";

export default object<LocationName>({
  name_city: Text,
  name_community: Text,
  name_region: Text,
  name_area: Text,
});
