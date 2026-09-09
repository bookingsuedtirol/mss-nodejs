import type { Tracking } from "../../types/request.js";
import { Text, object } from "../engine.js";

export default object<Tracking>({
  partner: Text,
  media: Text,
  campaign: Text,
  companyinfo: Text,
});
