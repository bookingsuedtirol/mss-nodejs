import type { Bank } from "../../types/response.js";
import { Text, object } from "../engine.js";

export default object<Bank>({
  name: Text,
  iban: Text,
  swift: Text,
});
