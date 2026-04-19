# Changelog

## 0.1.1 (2026-04-19)

### New Features

- **YAML data source support** — Timeline data can now be loaded from `.yml` / `.yaml` files or endpoints. Detection is automatic via URL extension or response `Content-Type` header.

### Security

- **XSS sanitization** — Event body text is now sanitized with [DOMPurify](https://github.com/cure53/DOMPurify) before rendering, preventing script injection from untrusted data sources.

### Accessibility

- Added ARIA attributes throughout: `role`, `aria-label`, `aria-selected`, `aria-hidden`, `aria-live`, and `aria-roledescription`.
- Navigation markers are now proper `button` elements with descriptive labels for screen readers.
- Navigation wrapper changed from `div` to semantic `nav` element.
- Prev/next buttons now have `aria-label` text ("Previous event" / "Next event").
- Added visible focus indicators (`focus-visible`) on all interactive elements.

### Improvements

- **Keyboard navigation** — Arrow keys (Left/Right/Up/Down) now navigate between slides when the timeline is focused.
- **Touch/swipe support** — Swipe left/right on touch devices to navigate between events.
- Safer data handling with optional chaining on event `text` properties, preventing crashes on malformed data.
- Removed unused `containerRef` in Timeline component.

### Dependencies

- Added `js-yaml` for YAML parsing.
- Added `dompurify` for HTML sanitization.

## 0.1.0

Initial release.
