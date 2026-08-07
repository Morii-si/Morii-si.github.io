# Agent Working Agreement

## Scope

This repository is the canonical source for The Morii Edition portfolio site. Preserve the established editorial-newspaper visual language unless the user explicitly requests a redesign.

## Before editing

1. Read `README.md`.
2. Inspect `app/page.tsx`, `app/morii-home.tsx`, and the relevant section of `app/globals.css`.
3. Preserve unrelated user files and uncommitted work.
4. For website design work, use the `ui-ux-pro-max` skill when it is available.

## Non-negotiable layout invariants

- The desktop reading canvas is based on a shared `1680 × 900` design frame.
- Homepage and 3D carousel outer frames must have identical width, height, and position at the same viewport size.
- The bottom border of `.timeline` and `.gallery` must align exactly on the homepage.
- Photos must remain fully inside `.gallery`; no title, caption, pin, or border may be clipped.
- Chinese glyphs use the scoped `Morii CJK Kai` font stack. Do not change the existing English typography without explicit approval.
- Do not add an entrance animation.

## Architecture notes

- `/` renders `MoriiHome` with `layoutVariant="wide-column-one"` and is the canonical homepage.
- `/layout-study` is a compatibility alias and should mirror the homepage rather than diverge.
- Photo replacements and annotations are device-local because they use `localStorage`.
- Keep `.openai/hosting.json` intact for Sites deployment.

## Verification

Run:

```bash
npm test
```

For layout changes, verify at a desktop viewport and assert:

- `.newspaper` has the same rectangle before and after switching to the carousel.
- `.timeline` and `.gallery` have equal `bottom` coordinates.
- `.polaroid-grid` remains inside `.gallery`.
- `document.documentElement.scrollWidth === document.documentElement.clientWidth`.

Also check a narrow mobile viewport for horizontal overflow.

## Git hygiene

- Work on a feature branch for substantial changes.
- Keep commits focused and descriptive.
- Never commit `node_modules`, build output, temporary screenshots, exported PPT files, or local scratch directories.
- Do not rewrite or delete existing history unless the user explicitly asks.
