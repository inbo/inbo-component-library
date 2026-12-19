# Changelog

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for
commit guidelines.

## [6.0.2](https://github.com/inbo/inbo-component-library/compare/v6.0.1...v6.0.2) (2026-12-19)


### Bug Fixes

* **deps:** allow date-fns 3 and 4 ([ceb641c](https://github.com/inbo/inbo-component-library/commit/ceb641c73d10961bfca4698f42426cda85c13152))

## [6.0.1](https://github.com/inbo/inbo-component-library/compare/v6.0.0...v6.0.1) (2026-12-15)


### Bug Fixes

* **data-table:** give spare width to long columns ([c499e13](https://github.com/inbo/inbo-component-library/commit/c499e13ef3bd5fb9f871d511688e853b63a9ecf6))
* **deps:** pin OpenLayers to 9.2.4 ([09c6be0](https://github.com/inbo/inbo-component-library/commit/09c6be0514ccca0d831132470e223c3b62273520))

## [6.0.0](https://github.com/inbo/inbo-component-library/compare/v5.0.1...v6.0.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* buttons are 40px high with 8px corners and no shadow; outlined buttons are primary-coloured by default. InboMenuItem is a union of InboMenuLink and InboMenuGroup, and menu links are anchors. The simple message dialog respects hideCancelButtonText and uses a filled continue button. Apps with their own Material theme should include inbo-button-overrides() and the INBO warn palette. See "Upgrading from 5.x" in the README.
* **theme:** the Flanders .ttf files are replaced by .woff2 files, and font weights are registered one step lighter than before (700 now renders Bold instead of Medium, 500 renders Medium instead of Regular). Apps with their own Material theme must include flanders-typography-overrides(). See "Upgrading to the Vlaanderen Design System typography" in the package README.

### Features

* **theme:** adopt Vlaanderen Design System typography and fonts ([33e1a4a](https://github.com/inbo/inbo-component-library/commit/33e1a4ae00c70ee9c503b4e1da16319b61e1f3a7))
* VLDS buttons, menu bar and feedback components ([a974a33](https://github.com/inbo/inbo-component-library/commit/a974a33a58bc11d1d259c1f60bd604495cf7199d))

## [5.0.1](https://github.com/inbo/inbo-component-library/compare/v5.0.0...v5.0.1) (2026-11-18)


### Bug Fixes

* **data-table:** let the actions column fit its label ([aaa5e39](https://github.com/inbo/inbo-component-library/commit/aaa5e398ce2d2f63fc2b1c98aaf52dbf9bc6973a))
* **data-table:** let the actions column fit its label ([13f5328](https://github.com/inbo/inbo-component-library/commit/13f5328298a3eae58469eec9a42b932cb6e64b05))

## [5.0.0](https://github.com/inbo/inbo-component-library/compare/v4.1.1...v5.0.0) (2026-10-13)


### ⚠ BREAKING CHANGES

* Angular 21 is no longer supported. Consumers must be on Angular 22.

### Features

* upgrade to Angular 22 ([ec896fc](https://github.com/inbo/inbo-component-library/commit/ec896fc68f9ed5aa71db9cc5a2fe8826930b404e))

## [4.1.1](https://github.com/inbo/inbo-component-library/compare/v4.1.0...v4.1.1) (2026-09-23)


### Bug Fixes

* **data-table:** keep paginator aligned during horizontal scrolling ([53ea2a6](https://github.com/inbo/inbo-component-library/commit/53ea2a680fbdbcbc8b1c7f20cd02d011ddb87502))
* **data-table:** keep paginator aligned during horizontal scrolling ([92910c2](https://github.com/inbo/inbo-component-library/commit/92910c2932a36b85867976058f5225d1624a5f89))

## [4.1.0](https://github.com/inbo/inbo-component-library/compare/v4.0.0...v4.1.0) (2026-09-03)


### Features

* **data-table:** add striped rows and muted header variant ([ce810df](https://github.com/inbo/inbo-component-library/commit/ce810dfdc9d21668c1ec19ca229ef4d95b16b57a))
* **data-table:** add striped rows and muted header variant ([21b3caa](https://github.com/inbo/inbo-component-library/commit/21b3caa1fbb02dfac5d7823a02d5eb8f42b3e254))

## [4.0.0](https://github.com/inbo/inbo-component-library/compare/v3.1.0...v4.0.0) (2026-09-02)


### ⚠ BREAKING CHANGES

* Angular 20 is no longer supported. Consumers must be on Angular 21.

### Features

* **data-table:** add slots and density for VIS-style overviews ([3a00f1f](https://github.com/inbo/inbo-component-library/commit/3a00f1fe160c122284b903fd8a52f8ad1c1b9752))
* **data-table:** add slots and density for VIS-style overviews ([130efe1](https://github.com/inbo/inbo-component-library/commit/130efe14e31cd73449ae001d10a514f74636034a))
* upgrade to Angular 21 ([cc552ab](https://github.com/inbo/inbo-component-library/commit/cc552ab7810f16ab247cea1b79dfbb1641f0efc3))


### Bug Fixes

* **data-table:** name the row action buttons for screen readers ([dd82e13](https://github.com/inbo/inbo-component-library/commit/dd82e139ff964ff027802b89c642c19ad9695f63))

## [3.1.0](https://github.com/inbo/inbo-component-library/compare/v3.0.10...v3.1.0) (2026-08-16)


### Features

* **data-table:** support configurable column behavior ([75f173f](https://github.com/inbo/inbo-component-library/commit/75f173fd7c5789608447751975233c8a51f84994))

## [3.0.10](https://github.com/inbo/inbo-component-library/compare/v3.0.9...v3.0.10) (2026-08-16)


### Bug Fixes

* **release:** pin package registry ([57b0177](https://github.com/inbo/inbo-component-library/commit/57b01778d438ac7d384f1a043efaee5bc1c3fcea))

## [3.0.9](https://github.com/inbo/inbo-component-library/compare/v3.0.8...v3.0.9) (2026-08-16)


### Bug Fixes

* **release:** use repository token for packages ([5c73929](https://github.com/inbo/inbo-component-library/commit/5c73929e0d7a277a3d0594833510dd83801508f4))

## [3.0.8](https://github.com/inbo/inbo-component-library/compare/v3.0.7...v3.0.8) (2026-08-16)


### Bug Fixes

* **deps:** resolve Angular security alerts ([17dbe9f](https://github.com/inbo/inbo-component-library/commit/17dbe9f981c49ad9127e4e6b523fe8883a67ce11))
* **deps:** resolve Dependabot security alerts ([ad95de7](https://github.com/inbo/inbo-component-library/commit/ad95de7bd9f13cde8adf99a905ea36c31cbf4a31))

### [3.0.7](https://github.com/inbo/inbo-component-library/compare/v3.0.6...v3.0.7) (2025-11-02)

### [3.0.6](https://github.com/inbo/inbo-component-library/compare/v3.0.4...v3.0.6) (2025-09-21)

### [3.0.5](https://github.com/inbo/inbo-component-library/compare/v3.0.4...v3.0.5) (2025-09-21)

### [3.0.4](https://github.com/inbo/inbo-component-library/compare/v3.0.3...v3.0.4) (2025-09-20)

### [3.0.3](https://github.com/inbo/inbo-component-library/compare/v3.0.2...v3.0.3) (2025-09-20)

### [3.0.2](https://github.com/inbo/inbo-component-library/compare/v3.0.1...v3.0.2) (2025-09-20)

### [3.0.1](https://github.com/inbo/inbo-component-library/compare/v3.0.0...v3.0.1) (2025-09-20)

## [3.0.0](https://github.com/inbo/inbo-component-library/compare/v2.1.0...v3.0.0) (2025-09-20)


### Bug Fixes

* sync package versions to v2.1.0 and improve release process ([7221bf3](https://github.com/inbo/inbo-component-library/commit/7221bf3636cdb91a1ced29472cdfbea22d166e06))

## [2.1.0](https://github.com/inbo/inbo-component-library/compare/v2.0.0...v2.1.0) (2025-07-28)

## [2.0.0](https://github.com/inbo/inbo-component-library/compare/v1.3.6...v2.0.0) (2025-05-25)

### [1.3.6](https://github.com/inbo/inbo-component-library/compare/v1.3.5...v1.3.6) (2025-05-14)

### [1.3.5](https://github.com/inbo/inbo-component-library/compare/v1.3.3...v1.3.5) (2025-05-09)

### [1.3.4](https://github.com/inbo/inbo-component-library/compare/v1.3.2...v1.3.4) (2025-05-08)

### [1.3.3](https://github.com/inbo/inbo-component-library/compare/v1.3.2...v1.3.3) (2025-05-08)

### [1.3.2](https://github.com/inbo/inbo-component-library/compare/v1.3.0...v1.3.2) (2025-05-06)

### [1.3.1](https://github.com/inbo/inbo-component-library/compare/v1.3.0...v1.3.1) (2025-05-06)

## [1.3.0](https://github.com/inbo/inbo-component-library/compare/v1.2.0...v1.3.0) (2025-04-30)

## [1.2.0](https://github.com/inbo/inbo-component-library/compare/v1.1.2...v1.2.0) (2025-04-29)

### [1.1.2](https://github.com/inbo/inbo-component-library/compare/v1.1.1...v1.1.2) (2025-04-29)

### [1.1.1](https://github.com/inbo/inbo-component-library/compare/v1.1.0...v1.1.1) (2025-04-29)

## [1.1.0](https://github.com/inbo/inbo-component-library/compare/v1.0.0...v1.1.0) (2025-04-29)


### Features

* add sortable directive to table ([#14](https://github.com/inbo/inbo-component-library/issues/14)) ([f03a24a](https://github.com/inbo/inbo-component-library/commit/f03a24adf7e799f46c18a452a739a9a1ce92609c))
* can be in 1 tag ([#14](https://github.com/inbo/inbo-component-library/issues/14)) ([8441d96](https://github.com/inbo/inbo-component-library/commit/8441d9671a7c2834ec75a004a946fdfadad5cc97))


### Bug Fixes

* move else template to correct ngif ([#14](https://github.com/inbo/inbo-component-library/issues/14)) ([7443b91](https://github.com/inbo/inbo-component-library/commit/7443b9199ffbe69c6eb436218eb3c733de9d391b))

## [1.0.0](https://github.com/inbo/inbo-component-library/compare/v0.0.50...v1.0.0) (2025-03-06)

### 0.0.55 (2025-02-19)

### 0.0.54 (2025-02-19)

### 0.0.53 (2025-02-19)

### 0.0.52 (2025-02-19)

### 0.0.51 (2025-02-18)

### [0.0.50](https://github.com/inbo/inbo-component-library/compare/v0.0.49...v0.0.50) (2024-12-02)

### [0.0.49](https://github.com/inbo/inbo-component-library/compare/v0.0.48...v0.0.49) (2024-10-14)

### [0.0.48](https://github.com/inbo/inbo-component-library/compare/v0.0.47...v0.0.48) (2024-07-31)

### [0.0.47](https://github.com/inbo/inbo-component-library/compare/v0.0.44...v0.0.47) (2024-07-31)

### [0.0.46](https://github.com/inbo/inbo-component-library/compare/v0.0.44...v0.0.46) (2024-07-31)

### [0.0.45](https://github.com/inbo/inbo-component-library/compare/v0.0.44...v0.0.45) (2024-05-21)

### [0.0.44](https://github.com/inbo/inbo-component-library/compare/v0.0.42...v0.0.44) (2024-05-02)

### [0.0.43](https://github.com/inbo/inbo-component-library/compare/v0.0.42...v0.0.43) (2024-05-02)

### [0.0.42](https://github.com/inbo/inbo-component-library/compare/v0.0.41...v0.0.42) (2023-12-17)

### Features

* **autocomplete:** Add flag to hide/show clear icon ([fecbb24](https://github.com/inbo/inbo-component-library/commit/fecbb245971962ab69bc8f38aee48452255cce16))

### [0.0.41](https://github.com/inbo/inbo-component-library/compare/v0.0.40...v0.0.41) (2023-12-17)


### Features

* **autocomplete:** Add option selected output event ([5c18bbe](https://github.com/inbo/inbo-component-library/commit/5c18bbe799faeeb7ddc1360f805d56a66daf431d))

### [0.0.40](https://github.com/inbo/inbo-component-library/compare/v0.0.39...v0.0.40) (2023-12-17)


### Features

* **autocomplete:** Add X icon on autocomplete to remove selected ([ef7c0af](https://github.com/inbo/inbo-component-library/commit/ef7c0af3372965a78ad2f71b64bca736f8d6cfec))

### [0.0.39](https://github.com/inbo/inbo-component-library/compare/v0.0.38...v0.0.39) (2023-12-16)

### [0.0.38](https://github.com/inbo/inbo-component-library/compare/v0.0.37...v0.0.38) (2023-12-16)

### [0.0.37](https://github.com/inbo/inbo-component-library/compare/v0.0.36...v0.0.37) (2023-02-17)

### [0.0.36](https://github.com/inbo/inbo-component-library/compare/v0.0.35...v0.0.36) (2023-02-14)

### [0.0.35](https://github.com/inbo/inbo-component-library/compare/v0.0.34...v0.0.35) (2023-02-10)

### [0.0.34](https://github.com/inbo/inbo-component-library/compare/v0.0.33...v0.0.34) (2023-02-08)

### [0.0.33](https://github.com/inbo/inbo-component-library/compare/v0.0.32...v0.0.33) (2023-02-06)

### [0.0.32](https://github.com/inbo/inbo-component-library/compare/v0.0.31...v0.0.32) (2023-01-19)

### [0.0.31](https://github.com/inbo/inbo-component-library/compare/v0.0.30...v0.0.31) (2023-01-19)

### [0.0.30](https://github.com/inbo/inbo-component-library/compare/v0.0.29...v0.0.30) (2023-01-16)

### [0.0.29](https://github.com/inbo/inbo-component-library/compare/v0.0.28...v0.0.29) (2023-01-13)

### [0.0.28](https://github.com/inbo/inbo-component-library/compare/v0.0.27...v0.0.28) (2023-01-11)

### [0.0.27](https://github.com/inbo/inbo-component-library/compare/v0.0.26...v0.0.27) (2022-10-26)

### [0.0.26](https://github.com/inbo/inbo-component-library/compare/v0.0.25...v0.0.26) (2022-10-26)

### [0.0.25](https://github.com/inbo/inbo-component-library/compare/v0.0.24...v0.0.25) (2022-10-25)

### [0.0.24](https://github.com/inbo/inbo-component-library/compare/v0.0.23...v0.0.24) (2022-10-24)

### [0.0.23](https://github.com/inbo/inbo-component-library/compare/v0.0.22...v0.0.23) (2022-10-19)

### [0.0.22](https://github.com/inbo/inbo-component-library/compare/v0.0.21...v0.0.22) (2022-10-14)

### [0.0.21](https://github.com/inbo/inbo-component-library/compare/v0.0.20...v0.0.21) (2022-10-13)

### [0.0.20](https://github.com/inbo/inbo-component-library/compare/v0.0.19...v0.0.20) (2022-10-13)

### [0.0.19](https://github.com/inbo/inbo-component-library/compare/v0.0.18...v0.0.19) (2022-10-13)

### [0.0.18](https://github.com/inbo/inbo-component-library/compare/v0.0.17...v0.0.18) (2022-10-13)

### [0.0.17](https://github.com/inbo/inbo-component-library/compare/v0.0.16...v0.0.17) (2022-10-05)

### [0.0.16](https://github.com/inbo/inbo-component-library/compare/v0.0.15...v0.0.16) (2022-10-03)

### [0.0.15](https://github.com/inbo/inbo-component-library/compare/v0.0.14...v0.0.15) (2022-09-27)

### [0.0.14](https://github.com/inbo/inbo-component-library/compare/v0.0.13...v0.0.14) (2022-09-27)

### [0.0.13](https://github.com/inbo/inbo-component-library/compare/v0.0.12...v0.0.13) (2022-09-22)

### [0.0.12](https://github.com/inbo/inbo-component-library/compare/v0.0.11...v0.0.12) (2022-09-22)

### [0.0.11](https://github.com/inbo/inbo-component-library/compare/v0.0.10...v0.0.11) (2022-09-21)

### [0.0.10](https://github.com/inbo/inbo-component-library/compare/v0.0.9...v0.0.10) (2022-09-21)

### [0.0.9](https://github.com/inbo/inbo-component-library/compare/v0.0.8...v0.0.9) (2022-09-09)

### [0.0.8](https://github.com/inbo/inbo-component-library/compare/v0.0.7...v0.0.8) (2022-09-07)
