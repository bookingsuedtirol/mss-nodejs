# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.65.0] - 2026-12-28

### Changed

- Reject requests with a clear error if `user`, `password` or `source` is missing
- Decode entities with `@nodable/entities`, as the `htmlEntities` option of `fast-xml-parser` is deprecated
- Ignore entities declared in the response's DOCTYPE

### Fixed

- Export `MSSError`, as documented in the readme

## [0.64.0] - 2026-12-28

### Changed

- Update dependencies

## [0.63.0] - 2026-12-28

### Changed

- Replace `jsonix` and `xmldom` with `fast-xml-parser` and a typed mapping engine
- Correct request and response types which didn't match the XML (**breaking change**):
  - Rename `SearchSpecial.offerId` to `offer_id`
  - Rename `Details.extr_price` to `extra_price`
  - Change `Options.picture_date` from `string` to `Date`
  - Change `Room.room_lts_id` and `PaymentTerm.description` from `number` to `string`
  - Change `RoomPrice.price_inclusive` from `Price[]` to `Price`
- Update dependencies

### Added

- Add `theme` field to `SearchOffer` request type
- Add `id_gog` and `id_lau` fields to `Matching` response type

### Fixed

- Fix error when setting `SearchSpecial.theme`
- Send `Data.form`, which was silently dropped
- Remove superfluous empty `<details/>` element sent along with `Data.details`

## [0.62.0] - 2026-12-28

### Fixed

- Send dates without time, as MSS rejects them otherwise (`Invalid value … for parameter …`)

## [0.61.0] - 2026-12-09

### Changed

- Require Node.js v24

## [0.60.0] - 2026-10-15

### Changed

- Remove picture URL rewrite to https://cdn.easychannel.it/…
- Update dependencies

## [0.59.0] - 2026-09-09

### Changed

- Update dependencies

## [0.58.0] - 2026-06-23

### Changed

- Update dependencies

## [0.57.0] - 2026-05-18

### Changed

- Update dependencies

## [0.56.0] - 2026-04-29

### Changed

- Update dependencies

## [0.55.0] - 2026-04-14

### Changed

- Update dependencies

## [0.54.0] - 2026-03-18

### Changed

- Replace `clone` and `nl2br` dependencies with native alternatives (`structuredClone`, inline regex)
- Update `module` and `moduleResolution` to `nodenext` in tsconfig

## [0.53.0] - 2026-03-18

### Changed

- Update dependencies

## [0.52.0] - 2025-11-04

### Changed

- Update dependencies

## [0.51.0] - 2025-09-09

### Changed

- Update dependencies

## [0.50.0] - 2025-07-24

### Changed

- Update dependencies

## [0.49.0] - 2025-05-20

### Changed

- Update dependencies

## [0.48.0] - 2025-03-07

### Changed

- Update dependencies

## [0.47.0] - 2025-01-28

### Added

- Add ESLint

### Changed

- Refactor `modifyOutput` function
- Update TypeScript target to ES2024
- Auto-fix files with ESLint (`eslint --fix`)

## [0.46.0] - 2025-01-28

### Changed

- Update dependencies

## [0.45.0] - 2025-01-15

### Fixed

- Type `Geolocation.altitude` and `Geolocation.distance` correctly

## [0.44.0] - 2025-01-11

### Changed

- Update dependencies

## [0.43.0] - 2024-12-19

### Added

- Add `informal_mail` field to `Hotel` response type

### Fixed

- Type `NormalizedHTMLString` fields correctly

## [0.42.0] - 2024-12-18

### Fixed

- Add `| null` to field types which are actually nullable in MSS

## [0.41.0] - 2024-12-16

### Changed

- Update dependencies

### Fixed

- Fix `Picture.title` type

## [0.40.0] - 2024-11-26

### Changed

- Refactor private `Client.defaultPayload` field
- Introduce HTML sanitization (`NormalizedHTMLString` type)
- Remove `NlToBr` from most properties
- Replace pseudo-boolean types (`0 | 1`) with actual booleans
- Update dependencies

### Fixed

- Fix typos and capitalization

## [0.39.0] - 2024-11-11

### Changed

- Set type of `Hotel.cin` to `string[]`

### Fixed

- Fix capitalization of the LTSData interface

## [0.38.0] - 2024-11-11

### Changed

- Refactoring: capitalize MSS in the code

### Fixed

- Make properties of `Result` optional

## [0.37.0] - 2024-11-11

### Changed

- Update error handling docs

## [0.36.0] - 2024-11-11

### Added

- Introduce MSSError to improve error handling

### Changed

- Require Node.js v22
- Use top level await in example
- Use wretch (based on fetch) for requests

## [0.35.0] - 2024-10-29

### Changed

- Revert type of Picture.url to `string` string again. Type `URL` causes compatibility issues

## [0.34.0] - 2024-10-28

### Added

- Install Prettier v3 as a dev dependency

### Changed

- Update dependencies
- Format all supported files with Prettier v3
- Change Picture.url type from string to URL
- Rewrite picture URLs to https://cdn.easychannel.it/…

## [0.33.0] - 2024-10-17

### Changed

- Add CIN (Codice Identificativo Nazionale) which MSS now returns
- Update dependencies

## [0.32.0] - 2024-07-01

### Changed

- Update dependencies

## [0.31.0] - 2024-05-08

### Changed

- Update dependencies

## [0.30.0] - 2024-03-06

### Changed

- Remove warning about this library being experimental
- Update dependencies
- Remove unnecessary .prettierignore file

## [0.29.0] - 2024-01-04

### Changed

- Set minimum Node.js version to v20

### Fixed

- Add missing @types/node package

### Changed

## [0.28.0] - 2024-01-04

### Changed

- Update dependencies
- Replace ts-node with tsx

## [0.27.0] - 2023-10-04

### Changed

- Bump to package-lock.json version 3

## [0.26.0] - 2023-10-04

### Changed

- Update dependencies

## [0.25.0] - 2023-06-22

### Changed

- Update dependencies

## [0.24.0] - 2023-04-06

### Changed

- Update package name @bookingsuedtirol/mss-nodejs where forgotten

## [0.23.0] - 2023-04-06

### Changed

- Rename package to @bookingsuedtirol/mss-nodejs

## [0.22.0] - 2023-04-06

### Changed

- Update example in README.md to ESM

### Fixed

- Fix exports of request/response types

## [0.21.0] - 2023-04-06

### Changed

- Convert package to ESM (**breaking change**)
- Use SWC with ts-node for development
- Update dependencies

## [0.20.0] - 2023-03-17

### Changed

- Update dependencies
- Update repository URL

## [0.19.0] - 2022-11-11

### Changed

- Update dependencies

### Added

- Add runnable example command

## [0.18.0] - 2022-09-15

### Changed

- Update dependencies

## [0.17.0] - 2022-02-22

### Changed

- Make TSConfig stricter
- Update dependencies

## [0.16.0] - 2022-01-18

### Changed

- Update dependencies
- MSS only returns zero or one logos per hotel. Change `hotel.logo?: Picture[]` to `hotel.logo?: Picture` because of this

## [0.15.0] - 2022-01-12

### Changed

- Update dependencies
- Update example and code in README.md to async/await

### Added

- Set the MSS request timeout to 20 seconds

## [0.14.0] - 2021-12-27

### Changed

- Update dependencies

## [0.13.0] - 2021-11-24

### Added

- Add `width` and `height` to `Picture`

## [0.12.0] - 2021-11-18

### Changed

- Update dependencies
- Update TypeScript target to ES2021

## [0.11.0] - 2021-10-20

### Changed

- Update dependencies
- Remove _node-fetch_ dependency
- Throw an error if MSS returns an error or responds with status codes >= 400

## [0.10.0] - 2021-09-28

### Changed

- Update dependencies
- Stricter TS configuration settings

### Security

- Add an alias to @xmldom/xmldom. The old xmldom package has been deprecated and contains security vulnerabilities, see https://www.npmjs.com/package/@xmldom/xmldom

## [0.9.0] - 2021-08-04

### Security

- Bump [xmldom](https://www.npmjs.com/package/xmldom) to v0.6.0

### Changed

- Update package-lock.json to v2
- Update dependencies

## [0.8.0] - 2021-05-13

### Changed

- Change images and MSS API call domain from www.bookingsuedtirol.com to easychannel.it
