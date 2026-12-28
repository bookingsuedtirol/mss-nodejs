import type { Theme } from "../../types/response.js";
import { Integer, Text, object } from "../engine.js";

export default object<Theme>({
  id: Integer,
  title: Text,
});
