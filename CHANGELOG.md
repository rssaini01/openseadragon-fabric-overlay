# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - Unreleased
### Changed
- `updateCanvasRotation(deg)` now rotates the whole viewport (`viewport.setRotation`). Before, it rotated only the first image. Code that relied on image-only rotation will see different results.
- Raised the minimum Fabric.js version to 7.4.0 and declared it as a peer dependency (`^7.4.0`). Apps on Fabric.js 7.0 to 7.3 must upgrade.

### Fixed
- The Fabric overlay now stays aligned with the image when OpenSeadragon rotates (#38).
- Rotated annotations are no longer hidden by Fabric's offscreen culling.

### Added
- Rotate button in the demo site toolbar.

### Security
- Bumped the test tooling's `vite` from 6.4.1 to 6.4.6 to fix CVE-2026-140097 (GHSA-p4f5-76q4-ffq7). This only affects development, not the published package.
## [2.0.0] - 2025-03-26

### Breaking Changes
- Upgraded to Fabric.js 7.x (from 6.x)
- Import syntax changed: use named imports (`import { Rect } from 'fabric'`) instead of namespace (`fabric.Rect`)

### Changed
- Updated all Fabric.js imports to use named exports
- Set default object origins to `left`/`top` for intuitive positioning (Fabric.js 7.x defaults to `center`/`center`)
- Updated README examples to reflect new Fabric.js 7.x import syntax
- Improved test coverage and mock implementations

### Fixed
- Selection rectangles and objects now position correctly from top-left corner
- Maintains backward compatibility with existing code expecting top-left positioning

## [1.3.0] - Previous Release

### Added
- Initial stable release with Fabric.js 6.x support
