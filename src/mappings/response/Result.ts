import type { Result } from "../../types/response.js";
import { list, object } from "../engine.js";
import Hotel from "./Hotel.js";
import Special from "./Special.js";

export default object<Result>({
  hotel: list(() => Hotel),
  special: list(() => Special),
});
