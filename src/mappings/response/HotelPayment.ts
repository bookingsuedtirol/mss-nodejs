import type { HotelPayment } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<HotelPayment>({
  methods: Integer,
});
