import type { Search } from "../../types/request.js";
import { Integer, Text, list, object, textAs } from "../engine.js";
import SearchAvailability from "./SearchAvailability.js";
import SearchDistance from "./SearchDistance.js";
import SearchHotel from "./SearchHotel.js";
import SearchLTS from "./SearchLts.js";
import SearchLocation from "./SearchLocation.js";
import SearchOffer from "./SearchOffer.js";
import SearchPriceList from "./SearchPriceList.js";
import SearchSpecial from "./SearchSpecial.js";

export default object<Search>({
  lang: textAs(),
  result_id: Text,
  agent: Text,
  id: list(Integer),
  search_hotel: () => SearchHotel,
  search_location: () => SearchLocation,
  search_distance: () => SearchDistance,
  search_offer: () => SearchOffer,
  search_lts: () => SearchLTS,
  search_special: () => SearchSpecial,
  search_availability: () => SearchAvailability,
  search_pricelist: () => SearchPriceList,
  in: list(Integer),
  transaction_id: Text,
  booking_id: Text,
  guest_email: Text,
  pic_group_id: Integer,
});
