import type { Error } from "../../types/response.js";
import { Integer, Text, object } from "../engine.js";

export default object<Error>({
  code: Integer,
  message: Text,
});
