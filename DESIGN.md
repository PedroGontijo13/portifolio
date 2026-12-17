---
name: Pedro Gontijo Portfolio (Cyberpunk)
description: Near-black field, electric green signal rail, hard white uppercase headings, dense monospaced records.
colors:
  ground: "#020303"
  accent: "#38ff8e"
  interference: "#ff65d8"
  registration: "#65f8ff"
  ink: "#f8fffa"
  ink-body: "#d3dbd5"
  ink-muted: "#c2cbc5"
  plate: "#090e0b"
  line: "#304c3b"
  control-line: "#659579"
typography:
  display:
    fontFamily: "Cyberpunk Plex Sans, IBM Plex Sans, sans-serif"
    fontSize: "clamp(46px, 12.4vw, 138px)"
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: "-0.03em"
  display-mobile:
    fontFamily: "Cyberpunk Plex Sans, IBM Plex Sans, sans-serif"
    fontSize: "clamp(46px, 17vw, 96px)"
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Cyberpunk Plex Sans, IBM Plex Sans, sans-serif"
    fontSize: "clamp(34px, 5.2vw, 72px)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  statement:
    fontFamily: "Cyberpunk Plex Sans, IBM Plex Sans, sans-serif"
    fontSize: "clamp(46px, 10.5vw, 150px)"
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: "-0.03em"
  lede:
    fontFamily: "Cyberpunk Plex Mono, IBM Plex Mono, monospace"
    fontSize: "clamp(15px, 1.5vw, 18px)"
    fontWeight: 400
    lineHeight: 1.65
  title:
    fontFamily: "Cyberpunk Plex Sans, IBM Plex Sans, sans-serif"
    fontSize: "clamp(24px, 3vw, 38px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Cyberpunk Plex Mono, IBM Plex Mono, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Cyberpunk Plex Mono, IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.1em"
  metadata:
    fontFamily: "Cyberpunk Plex Mono, IBM Plex Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  control: "0"
spacing:
  gutter: "clamp(22px, 4.5vw, 72px)"
  column-gap: "50px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "15px 22px"
  record:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.control}"
    padding: "24px"
---

# Design System: Pedro Gontijo Portfolio (Cyberpunk)

## Overview

**Creative North Star: "The Signal Rail"**

One thin green line runs down the page and every section hangs a small square marker on it. The ground is nearly black, headings are hard white uppercase, and everything that explains itself (copy, metadata, controls) is set in dense monospace. Cyan and magenta appear only as tiny static offsets at the edge of a short display word, a corner, or a fracture in a diagram. They never move and never touch body copy.

The page is dense but ruled, not boxed: fine 1px lines, square geometry, clipped corners, and horizontal records instead of rounded cards. The motion language from the earlier build is kept (smooth scroll-to, hero lock-in, scroll-linked rail, card entrances on request), but nothing flickers, glitches, or shifts color on a timer.

**Key Characteristics:**
- Near-black ground with a single electric green accent for rails, primary actions, signals and selected states.
- Uppercase semibold display type with tight tracking; monospace for everything read or operated.
- Square corners everywhere; diagonal clips on the primary button and lead image only.
- Static interference (cyan and magenta offsets) kept to short display elements and decorative marks.
- Grayscale, contrast-lifted imagery under a faint static scanline.

## Colors

A near-black field lit by one green signal, with two interference colors held in reserve.

### Primary
- **Signal Green** (#38ff8e): rail, section markers, primary button fill, selected and live states, the closing statement.

### Secondary
- **Registration Cyan** (#65f8ff): corners, registration marks, the left offset on the display name. Never for text blocks or controls.
- **Interference Magenta** (#ff65d8): the right offset on the display name and short fractures in the signal object. Never for text blocks or controls.

### Neutral
- **Ground** (#020303): page background and text on green.
- **Ink** (#f8fffa): headings and primary text.
- **Ink Body** (#d3dbd5): paragraphs and record copy.
- **Ink Muted** (#c2cbc5): metadata, captions, secondary labels.
- **Plate** (#090e0b): slightly raised dark field behind records and the stack cards.
- **Line** (#304c3b): hairline rules and the dormant rail.
- **Control Line** (#659579): borders of interactive controls.

### Named Rules
**The Two-Percent Interference Rule.** Cyan and magenta together cover under 2% of any viewport. If they read as a color scheme, remove them.

**The Rail Owns Green Rule.** Green marks structure and state, never decoration: if an element is green, it is the rail, a marker, a selection, an action, or the closing statement.

## Typography

**Display Font:** IBM Plex Sans, bound as "Cyberpunk Plex Sans" (600, 700)
**Body Font:** IBM Plex Mono, bound as "Cyberpunk Plex Mono" (400, 500)
**Label/Mono Font:** same as body

**Character:** A rational grotesque at poster scale against a typewriter-dense mono. The contrast is scale and case, not novelty.

### Hierarchy
- **Display** (600, clamp(46px, 12.4vw, 138px), 0.88, -0.03em, uppercase): the name in the opening viewport. 68px minimum above 700px wide; below 700px it is clamp(46px, 17vw, 96px) so GONTIJO fills the row.
- **Headline** (600, clamp(34px, 5.2vw, 72px), 0.95, -0.03em, uppercase): section titles and the closing statement.
- **Statement** (600, clamp(46px, 10.5vw, 150px), 0.88, -0.03em, uppercase, Signal Green): the closing line only.
- **Lede** (400, clamp(15px, 1.5vw, 18px), 1.65, Ink): the opening paragraph under the name.
- **Title** (600, clamp(24px, 3vw, 38px), 1, -0.02em, uppercase): record titles.
- **Body** (400, 14px, 1.7, 65ch max): paragraphs, record copy.
- **Label** (500, 12px, 0.1em, uppercase): buttons, nav, field labels.
- **Metadata** (400, 11px, 0.08em, uppercase): dates, directory entries, facts keys.

### Named Rules
**The Short Offset Rule.** Displaced color copies belong to display words of one or two lines. Body text stays whole.

## Layout

A 2px green rail sits at the left gutter for the whole main column, with a square marker at each section. Sections are unequal two-column: a narrower introduction (about 1fr) beside a wider record, matrix, or list (about 2.2fr) with a 50px column gap. The opening is a large uppercase title with a compact geometric signal object to its right, then lede and actions, then a ruled facts row. The page closes on a large green statement and a compact directory footer. Page gutter is clamp(22px, 4.5vw, 72px).

Responsive: at 1050px the main split tightens, the signal object shrinks, and record details drop beneath identity and terms. At 700px the section introduction stacks above its content, matrices and record groups collapse, the rail narrows but stays, facts keep two columns, small image-and-text entries keep a thumbnail beside text, comparison rows stack internally, and footer groups sit in two columns.

## Elevation & Depth

Flat. Depth comes from the Plate tone and fine rules, never from shadows. A faint static scanline overlay (about 3% opacity) covers the page and the lead image, and a small green glow (a few pixels) may mark a live signal. Neither may lower text contrast.

### Named Rules
**The Flat-By-Default Rule.** No drop shadows. State changes are an inversion or a brighter edge.

## Shapes

Square (radius 0). Fine 1px rules, clipped corners, occasional stepped edges. The primary button and the lead image clip diagonally at opposing corners. The clip lives on a pseudo-element so keyboard focus outlines stay visible outside it.

## Components

### Buttons
- **Shape:** square, diagonal clip on two opposing corners (primary only).
- **Primary:** Signal Green fill, Ground text, compact uppercase mono, 16px 28px.
- **Hover / Focus:** instant inversion to Ink fill. Focus is a 2px Signal Green outline offset 4px, outside the clip. Press moves 1px, no easing.
- **Secondary:** 1px Control Line border, Ink text; hover brightens the edge to Signal Green.

### Records (work)
- **Layout:** broad horizontal row: grayscale image with clipped corner, then identity and terms, then layers and link. Details move beneath at 1050px, stack at 700px.
- **Surface:** Plate fill, 1px Line border, no radius, no shadow.
- **Hover:** edge brightens to Signal Green, immediately.
- **No-link variant:** private systems have no live site; the link is replaced by a Metadata-size note ("Private repository. Walkthrough on request."),.

### Portrait (hero)
- Right column of the opening: one 825x1024 portrait, grayscale with contrast 1.12, faint static scanlines, clipped top-right corner. A small cyan corner bracket and a short magenta bar sit just outside the clip. The photo crossfades gray to color on a 10s loop (5s each, 0.5s fade) so the color is noticed; hover pauses it, reduced-motion keeps it gray. Captioned "AI-edited portrait" in Metadata type.
- Below 700px the opening reorders to name (17vw, max 96px), then the portrait as a full-width square crop on the face, then lede, status and actions. The Email button spans the row; GitHub and LinkedIn share the next row.

### Cards (stack)
- Six square cards (one per stack group) in a 3-column grid (2 at 1050px, 1 at 460px): Plate fill, 1px Line border, group name in uppercase display over a hairline, items in Body.
- A row of square radio buttons picks the entrance (Deal, Unfold, Scan, Shutter, Assemble) and Replay runs it again. The first entrance plays once when the section scrolls in; every other run answers a click.
- Entrances are GSAP timelines over the same DOM. Green appears only as the traced outline and the scan line while an entrance runs. When a timeline ends, all inline styles are cleared. Reduced motion shows the cards at rest.

### Process (path)
- Rows hang off a vertical 1px track with square markers; the year is the marker label.

### Lab controls
- Square radio buttons in Control Line, selected state filled Signal Green with Ground text.

### Navigation
- Fixed bar on Ground with a 1px Line bottom rule; uppercase mono links; outlined Email button.

## Do's and Don'ts

### Do:
- **Do** keep green for the rail, markers, selection, actions and the closing statement.
- **Do** keep every interference offset static and away from copy and controls.
- **Do** use grayscale images with modest contrast and fine scanlines; reserve width and height.
- **Do** keep focus visible with an offset outline outside any clipped shape.
- **Do** honor prefers-reduced-motion: rail full, content visible, no reveals.

### Don't:
- **Don't** use rounded cards, pills, large neon gradients, or broad multicolor lighting.
- **Don't** add flashing glitches, animated noise, parallax, or terminal output.
- **Don't** fabricate barcodes or channel labels that read as real product status; decorative marks must stay obviously decorative.
- **Don't** invent metrics, clients, or testimonials.
- **Don't** put the earlier neon kanji, rain, or scarlet button into this world; that design is preserved at /neon.
