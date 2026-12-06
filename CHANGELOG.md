# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Repository structure: README, docs, CI, issue and pull-request templates.
- Price adapter with Coinbase primary and Mempool.space fallback.

### Changed

- Moved UX and price research into `docs/`.
- Adopted the Denominate design system with light, dark and dim themes.

## [0.1.0] - 2026-12-06

### Added

- Claim-first device account: claim a link without signing up.
- Send money as a bearer link, with a copyable share URL.
- Coco v2 wallet engine (`@cashu/coco-core`, `coco-react`, `coco-indexeddb`).
- Test-mint top-up and fiat-first balance display.
- Light, dark and dim themes; Geist, Geist Mono and Source Serif 4.
- Wallet UX baseline across 15 wallets and a price-feed comparison.

### Security

- Test network only. No real money, no cash-out, and no production custody.
