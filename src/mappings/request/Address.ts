import type { Address } from "../../types/request.js";
import { Text, object } from "../engine.js";

export default object<Address>({
  street: Text,
  zipcode: Text,
  city: Text,
  country: Text,
});
