import type { Company } from "../../types/request.js";
import { Text, object } from "../engine.js";
import Address from "./Address.js";

export default object<Company>({
  name: Text,
  taxnumber: Text,
  recipient_code: Text,
  address: () => Address,
});
