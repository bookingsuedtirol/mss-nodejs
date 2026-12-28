import type { Hotel } from "../../types/response.js";
import {
  Decimal,
  Double,
  Integer,
  Text,
  list,
  object,
  textAs,
  wrapped,
} from "../engine.js";
import Bool from "../types/Boolean.js";
import CommaList from "../types/CommaSeparatedList.js";
import HtmlText from "../types/NormalizedHTMLString.js";
import Address from "./Address.js";
import Channel from "./Channel.js";
import CheckInOut from "./CheckInOut.js";
import Contact from "./Contact.js";
import Feature from "./Feature.js";
import Geolocation from "./Geolocation.js";
import HotelPayment from "./HotelPayment.js";
import LTSData from "./LtsData.js";
import Location from "./Location.js";
import LocationName from "./LocationName.js";
import Matching from "./Matching.js";
import Picture from "./Picture.js";
import PictureGroup from "./PictureGroup.js";
import Rating from "./Rating.js";

export default object<Hotel>({
  id: Integer,
  id_lts: Text,
  bookable: Bool,
  name: Text,
  cin: CommaList,
  type: Integer,
  stars: Double,
  address: () => Address,
  features: Integer,
  location: () => Location,
  location_name: () => LocationName,
  geolocation: () => Geolocation,
  contact: () => Contact,
  headline: HtmlText,
  description: HtmlText,
  hotel_payment: () => HotelPayment,
  matching: () => Matching,
  logo: wrapped("logo", () => Picture),
  pictures: wrapped(
    "pictures",
    list(() => Picture),
  ),
  picture_groups: wrapped(
    "picture_groups",
    list(() => PictureGroup),
  ),
  gallery: wrapped(
    "gallery",
    list(() => Picture),
  ),
  channel: () => Channel,
  features_view: wrapped(
    "features_view",
    list(() => Feature),
  ),
  lts_data: () => LTSData,
  pos: wrapped("pos", list(Text)),
  price_engine: Integer,
  language: textAs(),
  check_in: () => CheckInOut,
  check_out: () => CheckInOut,
  price_from: Decimal,
  board: Integer,
  pers_age_min: Integer,
  ratings: wrapped(
    "ratings",
    list(() => Rating),
  ),
  informal_mail: Bool,
});
