---
name: The Morii Edition
description: A romantic, lively personal broadsheet where work, judgment, and life become explorable stories.
colors:
  ink: "#151412"
  newsprint: "#f7f4ef"
  warm-paper: "#eee8de"
  story-coral: "#d98273"
  story-coral-pale: "#faeee9"
  story-blue: "#91aec9"
  story-blue-pale: "#eef4f8"
  story-peach: "#e8a27f"
  story-peach-pale: "#fbf0e8"
  editorial-yellow: "#f6d86f"
  botanical-sage: "#9aaa83"
typography:
  display:
    fontFamily: "Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(48px, 5.5vw, 82px)"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Morii CJK Kai, Georgia, serif"
    fontSize: "clamp(20px, 1.55vw, 28px)"
    fontWeight: 900
    lineHeight: 1.02
  body:
    fontFamily: "Morii CJK Kai, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "Morii CJK Kai, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  paper: "0px"
  portal: "76px 76px 4px 4px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "28px"
components:
  utility-button:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "7px 11px"
  paper-card:
    backgroundColor: "{colors.newsprint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "14px"
---

# Design System: The Morii Edition

## Overview

**Creative North Star: "The Romantic Living Broadsheet"**

The interface behaves like a personal newspaper assembled by hand: disciplined editorial rules establish trust, while tinted paper, pinned photos, small drawn marks, and authored Morii portraits keep it intimate and alive. Density is intentional, but the three column stories remain immediately legible.

The visual world is romantic, nimble, and playful without changing the portfolio's serious subject matter. Color belongs to story regions rather than becoming a global wash; motion is a quiet invitation from the characters, never an entrance sequence.

**Key Characteristics:**
- Fixed broadsheet composition at desktop, responsive reading flow on narrow screens.
- Warm dotted newsprint, black editorial rules, and restrained structural shadows.
- Coral Work Log, mist-blue Life Notes, and peach Photo Diary story families.
- Chibi portraits integrated into arched windows at the destination boundaries.
- Italic editorial typography paired with scoped Chinese Kai glyphs.

## Colors

The palette uses near-black ink on warm paper, then assigns one soft accent family to each story destination.

### Primary
- **Newspaper Ink:** Provides all type, rules, borders, and high-contrast controls.
- **Warm Newsprint:** The shared canvas that keeps the page tactile rather than digitally white.

### Secondary
- **Work Log Coral:** Frames career chronology and its portal.
- **Life Notes Mist Blue:** Marks personal notes, waveform details, and the listening character.
- **Photo Diary Peach:** Holds the photographic strip and camera character.

### Tertiary
- **Editorial Yellow:** Reserved for dates, active utility states, and small points of attention.
- **Botanical Sage:** Appears only in quiet organic marks and the masthead color rule.

**The Story Ownership Rule.** Coral, blue, and peach do not decorate arbitrarily; each color stays attached to its destination and may tint that destination's detail page.

## Typography

**Display Font:** Georgia/Cambria with classic serif fallbacks  
**Body Font:** Morii CJK Kai scoped before system sans fallbacks  
**Label/Mono Font:** Morii CJK Kai scoped before system monospace fallbacks

**Character:** Large, high-contrast italic display lettering creates the edition identity. Compact uppercase labels, italic section heads, and Kai-style Chinese glyphs make the dense page feel authored rather than corporate.

### Hierarchy
- **Display:** Heavy italic, tightly tracked, reserved for “THE MORII EDITION.”
- **Headline:** Heavy italic serif for column and story titles.
- **Body:** Compact 11–14px reading text in dense cards; preserve clear 1.25–1.35 line height.
- **Label:** Bold uppercase mono/Kai text with visible tracking for column flags, portal tabs, dates, and controls.

**The Editorial Contrast Rule.** Display and headings are italic serif; navigation and metadata are compact upright labels. Do not flatten both roles into one system font.

## Layout

Desktop uses one shared 1680 × 900 reading frame. The first column occupies about 31.6%; the remaining area contains two upper columns and one shared photo gallery. Work Log and Photo Diary share an exact bottom coordinate, and every polaroid—including pin, image, caption, and border—must remain inside the gallery.

Spacing follows a compact 6/10/14/20/28px rhythm. At 760px and below, the broadsheet becomes a single reading flow, utility buttons form a two-column grid, photos become two columns, and horizontal overflow remains zero. `/layout-study` mirrors the canonical homepage.

## Elevation & Depth

Depth is structural and shallow: paper layers use 2–3px hard offsets with low-opacity story color or ink. The page frame alone receives a larger ambient offset. Hover states move by only 1–3px; there is no floating-card elevation system.

**The Paper Stack Rule.** A shadow must read as a second sheet or printing offset, never as glossy product-card elevation.

## Shapes

The system is predominantly square-cornered, ruled, and rectangular. The single recurring curved geometry is the tall arched story window behind each portrait. Polaroids rotate slightly and use circular pin heads; other containers remain square.

## Components

### Buttons
- **Shape:** Square, thin ink border, compact horizontal padding.
- **Primary:** White paper with ink text; the Guestbook utility reverses to ink with white text.
- **Hover / Focus:** A one-pixel lift and pale-yellow paper shift; retain a visible focus outline.

### Cards / Containers
- **Corner Style:** Square newsprint panels with 2px rules.
- **Background:** Neutral, coral, blue, or peach paper according to story ownership.
- **Shadow Strategy:** Shallow printing offset only.
- **Internal Padding:** Usually 12–16px.

### Navigation
- Compact utility buttons sit above the masthead and wrap into a two-column grid on mobile. Their order and wording remain stable.

### Story Window
- Each portal combines a tinted arch, transparent authored portrait, sill, and short destination tab.
- Work rests on the timeline boundary; Life leans into the upper-right of its blue card; Photo sits on the gallery's upper-right edge.
- Idle motion is limited to a 0–3px breathing drift and is disabled for `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** preserve the three column themes and their content ownership.
- **Do** keep story characters physically attached to the region they open.
- **Do** use fine rules, paper tint, pins, waveform, bookmarks, and botanical marks to enrich the newspaper world.
- **Do** test the 1680 × 900 invariants and narrow-screen overflow after layout changes.

### Don't:
- **Don't** reintroduce circled 01/02/03 story-sequence badges; timeline stop numbers 01–05 remain semantic chronology.
- **Don't** add an entrance animation or obscure content behind motion.
- **Don't** replace the three destinations with generic portfolio cards or change the established English typography without approval.
- **Don't** expose review annotations on the normal homepage; they belong behind `?review=1`.
