import type { Address } from "../../types/response.js";
import { Text, object } from "../engine.js";

export default object<Address>({
  street: Text,
  zip: Text,
  zipcode: Text,
  city: Text,
  country: Text,
  url_streetview: Text,
});
