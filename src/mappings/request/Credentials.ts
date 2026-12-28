import type { Credentials } from "../../types/request.js";
import { Text, object } from "../engine.js";

export default object<Credentials>({
  user: Text,
  password: Text,
  source: Text,
});
