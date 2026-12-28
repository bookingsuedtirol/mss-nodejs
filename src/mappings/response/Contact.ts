import type { Contact } from "../../types/response.js";
import { Text, object } from "../engine.js";

export default object<Contact>({
  email: Text,
  phone: Text,
  fax: Text,
  web: Text,
});
