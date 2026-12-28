import type { Form } from "../../types/request.js";
import { Text, object } from "../engine.js";

export default object<Form>({
  url_success: Text,
  url_failure: Text,
});
