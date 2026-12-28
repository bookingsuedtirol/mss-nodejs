import type { Picture } from "../../types/response.js";
import { Integer, Text, object } from "../engine.js";

export default object<Picture>({
  url: Text,
  time: Integer,
  title: Text,
  copyright: Text,
  width: Integer,
  height: Integer,
});
