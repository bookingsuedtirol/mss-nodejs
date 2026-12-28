# mss-nodejs

[![npm version](https://img.shields.io/npm/v/@bookingsuedtirol/mss-nodejs.svg?style=flat)](https://www.npmjs.com/package/@bookingsuedtirol/mss-nodejs)

MSS API v2.0 wrapper for Node.js projects.

## Available services

- [x] getHotelList
- [x] getSpecialList
- [x] getRoomList
- [x] getPriceList
- [x] getRoomAvailability
- [x] getHotelPictures
- [x] getHotelPictureGroups
- [ ] prepareBooking
- [ ] getBooking
- [ ] createInquiry
- [ ] getUserSources

## Runnable example

Copy `.env.example` to `.env`, fill in your credentials and run `npm run dev`.

## Example

```js
import { Client, Request, MSSError } from "@bookingsuedtirol/mss-nodejs";

const client = new Client({
  user: "username",
  password: "password",
  source: "source",
});

const res = await client.request((req) => {
  req.header.method = "getHotelList";
  req.request.search.id = [11230];
  req.request.options = {
    hotel_details:
      Request.HotelDetails.BasicInfo |
      Request.HotelDetails.PaymentOptionsForOnlineBooking,
  };
  return req;
});

const hotel = res.result.hotel[0];
console.log(hotel.name); // => "Hotel Lichtenstern"
console.log(hotel.stars); // => 3
```

## Error handling

If MSS returns an error response or the request times out, the promise is rejected with a MSSError:

```js
try {
  const res = await client.request((req) => {
    // …
  });
  // do something with res
} catch (err) {
  if (err instanceof MSSError) {
    // handle the error
    console.error(err);
    return;
  }

  // handle generic errors
  throw err;
}
```
