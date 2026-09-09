import type { Guest } from "../../types/request.js";
import { Text, object } from "../engine.js";
import Bool from "../types/Boolean.js";
import Address from "./Address.js";

export default object<Guest>({
  gender: Text,
  prefix: Text,
  firstname: Text,
  lastname: Text,
  email: Text,
  phone: Text,
  address: () => Address,
  newsletter: Bool,
});
