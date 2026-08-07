# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitor is someone learning about Morii Tang through her work, business background, and life outside work. Morii is also a direct user of the page through its local photo replacement and annotation tools.

## Product Purpose

The Morii Edition is a personal portfolio that presents Morii as an AI-native product builder with finance and product sense, while showing the interests and memories that make the person behind the work feel vivid. Success means a visitor can quickly understand all three facets and choose one of the three story paths to explore further.

## Positioning

The portfolio behaves like a personal newspaper edition: professional experience, commercial judgment, and everyday life share one editorial front page instead of being separated into a conventional résumé site and an unrelated personal gallery.

## Operating Context

Visitors primarily scan the 1680 × 900 desktop front page, then enter Work Log, Life Notes, or Photo Diary. Morii may replace gallery photos and add review annotations locally in the browser.

## Capabilities and Constraints

- `/` is the canonical homepage; `/layout-study` mirrors it.
- Work Log, Life Notes, and Photo Diary are three distinct linked destinations.
- Homepage and 3D carousel share the same 1680 × 900 frame.
- The timeline and gallery bottom edges align exactly.
- Photos remain fully inside the gallery.
- Photo replacements and annotations remain device-local through `localStorage`.
- The site stays private unless Morii explicitly changes access.
- The homepage has no entrance animation.

## Brand Commitments

- Name: The Morii Edition.
- Preserve the three Column themes and their current factual content.
- Editorial-newspaper foundation with a romantic, lively, playful personal character.
- The approved Version One reference image is binding visual authority for the homepage.
- Use the provided Morii avatar artwork; character windows guide visitors to the three story pages.
- Chinese glyphs use the scoped Morii CJK Kai stack; established English typography remains unchanged.

## Evidence on Hand

- Approved homepage reference: `/var/folders/1y/l4rql9ns54nd9fj_dmsqvff80000gn/T/codex-clipboard-ecadaebe-bebd-4846-9e0f-9c5d20f3d7dc.png`.
- Transparent three-character sheet: `public/morii-character-sheet.png`.
- Existing work timeline, finance background, life notes, photos, and destination-page content in `app/`.
- No testimonials, customer logos, performance benchmarks, or commercial claims are supplied and none should be fabricated.

## Product Principles

1. The three Column themes remain the stable information architecture.
2. Personality is expressed through authored illustration, color, and editorial details without obscuring the content.
3. Each story entrance visibly belongs to the section it opens.
4. The front page remains readable as one balanced newspaper canvas before any interaction.
5. Review tools stay out of the published reading experience until intentionally opened.

## Accessibility & Inclusion

Preserve keyboard navigation, visible focus, reduced-motion behavior, readable contrast, semantic links and buttons, and a mobile layout without horizontal overflow.
