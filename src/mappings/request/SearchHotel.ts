import type { SearchHotel } from "../../types/request.js";
import { Integer, Text, object } from "../engine.js";
import Stars from "./Stars.js";

export default object<SearchHotel>({
  name: Text,
  type: Integer,
  stars: () => Stars,
  feature: Integer,
  theme: Integer,
});
