import type { Feature } from "../../types/response.js";
import { Integer, Text, object } from "../engine.js";

export default object<Feature>({
  id: Integer,
  title: Text,
});
