import type { PictureGroup } from "../../types/response.js";
import { Integer, Text, object } from "../engine.js";

export default object<PictureGroup>({
  id: Integer,
  name: Text,
});
