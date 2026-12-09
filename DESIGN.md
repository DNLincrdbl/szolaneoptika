---
name: Szolane Optika
description: Optician and eye-care practice in Tápiószele; white ground, emerald-deep type, gold as a pinpoint.
colors:
  paper: "#ffffff"
  paper-2: "#eef3f0"
  ink: "#0e1d17"
  mist: "#5f6b65"
  line: "rgba(14, 29, 23, 0.12)"
  emerald: "#0f3a2d"
  emerald-2: "#174a3b"
  emerald-deep: "#0a271f"
  gold: "#c5a25b"
  gold-soft: "#e0c993"
typography:
  display:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "28.9cqw"
    fontWeight: 700
    lineHeight: 0.8
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 5.4vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "-0.06em"
    fontFeature: "tnum"
  lead:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.2vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  readout:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
rounded:
  card: "28px"
  card-inset: "22px"
  chip: "18px"
  pill: "9999px"
spacing:
  gutter: "12px"
  card-pad: "28px"
  card-pad-lg: "40px"
  panel-pad: "64px"
  section: "128px"
  section-sm: "96px"
components:
  button-primary:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 6px 0 24px"
  button-primary-hover:
    backgroundColor: "{colors.emerald-2}"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.emerald-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 6px 0 24px"
  button-light-hover:
    backgroundColor: "{colors.paper-2}"
  button-line:
    textColor: "{colors.emerald-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 6px 0 24px"
  button-call:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.emerald-deep}"
    rounded: "{rounded.pill}"
    height: "64px"
    padding: "0 8px 0 28px"
  button-call-hover:
    backgroundColor: "{colors.gold-soft}"
  card-photo:
    backgroundColor: "{colors.emerald-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  card-panel:
    backgroundColor: "{colors.emerald-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.panel-pad}"
  card-quiet:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  caption-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "12px 16px"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "8px"
    padding: "8px 12px"
  nav-link-active:
    textColor: "{colors.emerald}"
---

# Design System: Szolane Optika

## Overview

**Creative North Star: "The Trial Lens"**

The whole site is an eye test that resolves. Type is set very large and emerald-deep on plain white, and a lens (a real cut-out pair of glasses on the home page, a gold-scaled trial lens on every subpage title) passes over it and shows the words sharp, magnified or reversed out in white. Things arrive soft and become sharp: letters rise out of blur, sections pull into focus as they scroll in, a page opening pulls focus once. Everything else is quiet so that this one gesture carries the identity.

Density is low and generous. The page column is wide (90rem) with tight 12px gutters between big rounded cards, so the site reads as a wall of large, calm tiles rather than a grid of small boxes. Colour is restrained to two families: the shop's emerald (three depths) and white, with gold from the logo used as a pinpoint. Photography is real: the shop's own rooms and instruments, free-licence portraits in frames, and distributor-supplied brand campaign images only.

The system rejects the category default of a smiling face in frames under a stock call-to-action band, and it rejects decorative labels stacked above headlines.

**Key Characteristics:**
- White ground, emerald-deep display type in Instrument Sans 700, tight negative tracking.
- One lens gesture per opening: the home glasses magnify the name; every subpage title is read through a trial lens.
- Focus as motion grammar: blur to sharp, once, never looping.
- Big 28px-rounded cards on 12px gutters; pill buttons with a round arrow disc.
- Gold appears as a dot, a rim, a figure, or the single call button; never as a field.
- Flat surfaces; shadow only under objects that physically float (the glasses, the dealt cards, the lens rim).

## Colors

Two families, white and the shop's emerald, with logo gold held back to a pinpoint.

### Primary
- **Emerald Deep** (emerald-deep): The ground of every dark panel (eye doctor, spec sheet, call-to-action, footer, first-visit opening) and the colour of display type on white. The brand's own green at its darkest.
- **Shop Emerald** (emerald): Primary buttons, active navigation, link text, emphasised word inside a headline ("számít.", "és látszani."), icon discs.
- **Lamp Emerald** (emerald-2): Hover state of emerald buttons and the soft radial pool of light behind the glasses on the spec sheet. Never a surface on its own.

### Secondary
- **Logo Gold** (gold): The single call button per dark panel, the focus ring, the trial-lens rim and its scale, the full stop in a subpage title.
- **Pale Gold** (gold-soft): Large figures on emerald (1+1, the doctor's Saturday), callout dots, gold hover state, text selection, title full stop seen through the lens.

### Neutral
- **Paper** (paper): The page ground and the light pill button. Pure white, by the client's choice.
- **Mint Paper** (paper-2): Quiet cards (free fitting, the −20% offer, hours and map panel, brand-logo fallback) and light hover fill.
- **Ink** (ink): Body and headline text on white; slightly green so it sits with the emerald.
- **Mist** (mist): Secondary grey-green for incidental muted text. Most muted text is ink or paper at reduced opacity (60–75%) rather than this token.
- **Hairline** (line): Card borders, list dividers, the header's bottom rule.

### Named Rules
**The Two-Colour Box Rule.** Any one card, panel or section carries emerald-deep (or emerald) and white as its lead colours; gold enters only as a pinpoint (a dot, a rim, a figure, one button). A box never mixes gold fields with green fields.

**The Single Gold Button Rule.** Within one dark panel at most one control is gold, and it is the phone call. The secondary action beside it is a hairline pill.

## Typography

**Display Font:** Instrument Sans (with ui-sans-serif, sans-serif)
**Body Font:** Instrument Sans (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono, used only for the optical readout in the first-visit opening

**Character:** One family doing everything, pushed to two extremes: width-filling bold display set very tight, and plain, comfortably large body text for older readers.

### Hierarchy
- **Display** (700, fills the stage width, line-height 0.8, -0.055em): The shop name in the home opening and each subpage title in the lens title, sized by script to the full column on one line (wrapping only below 46px).
- **Headline** (700, clamp 2.25–4.25rem, 1): Every section headline. Sentences ending in a full stop: "Aktuális akciók."
- **Statement** (700, clamp 2.25–5.5rem, 1.04): The single large sentence that opens a subpage body after its hero.
- **Title** (700, clamp 1.5–2.1rem, 1.05): Headlines inside cards.
- **Figure** (700, line-height 0.85, -0.06em, tabular figures): Prices, dates and offer numbers set as type (1+1, −20%, 24 999, 0 Ft); size set per card.
- **Lead** (400, clamp 1.0625–1.1875rem, 1.6, ink at 68%): The sentence under a headline, max about 36rem.
- **Body** (400, 15–17px, 1.5–1.6): Card text and descriptions; never below 13px.
- **Label** (600, 15px): Buttons, topic links, brand names.

### Named Rules
**The Full-Stop Headline Rule.** Headlines are short sentences in sentence case ending with a full stop, never a question or exclamation. The subpage title's full stop is picked out in gold.

**The No-Kicker Rule.** No small label, eyebrow or category tag sits above a headline. The headline starts the block. The two tracked-uppercase settings that exist are native artefacts, not labels: the spaced "OPTIKA" of the logo lockup beside the name, and the letters of an eye chart.

## Layout

One wide column (max 90rem) with small outer gutters (8–12px), inside which content blocks get their own 12–20px inner padding. Cards sit edge to edge on a 12px gap, in asymmetric fractional grids (1.55 / 1 / 0.85, 2.1 / 1 / 1 / 1, 1 / 2.2 / 1) with fixed rows on large screens (38–44rem tall) and stacked minimum heights on small ones. Sections are separated by space alone: 96px on small screens, 128px from the sm breakpoint. Headline rows put the headline and lead on the left and a single topic link on the right, aligned to the bottom, from lg up.

Breakpoints follow Tailwind defaults (sm 640, md 768, lg 1024, xl 1280); the header switches from a menu button to the full navigation at xl. The home opening uses container-query units so the name, the glasses and the magnified lens copies scale together; on phones the glasses grow past the column (154% width) so they still frame the name.

**The Same Opening, Same Ending Rule.** Every subpage opens with the page hero (its title read through the trial lens, then a hairline, one lead sentence and in-page links) and ends with the call-to-action panel. The legal notices page is the one exception that ends without it.

## Elevation & Depth

Flat by default. Depth comes from tone (white, mint paper, three emerald depths) and from photography under gradients, not from shadows on cards. Shadows exist only under things that physically float over the page: the cut-out glasses, the dealt brand cards, and the trial-lens rim. Each is long, soft, low and tinted emerald-deep rather than black on white grounds.

### Shadow Vocabulary
- **Object on paper** (`drop-shadow(0 28px 30px rgba(10,39,31,0.16))`): The cut-out glasses on the white home opening.
- **Object on emerald** (`drop-shadow(0 30px 40px rgba(0,0,0,0.45))`): The same glasses on the dark spec sheet.
- **Dealt card** (`0 40px 80px -30px rgba(10,39,31,0.55)`): The top card of the brand deck; cards beneath use `0 24px 50px -24px rgba(10,39,31,0.45)`.
- **Lens rim** (`0 24px 60px -20px rgba(10,39,31,0.55)`): The trial lens over a subpage title.
- **Scrolled header** (`inset 0 -1px 0 var(--line), 0 10px 30px -18px rgba(10,39,31,0.35)`): The fixed header once the page has scrolled.

### Named Rules
**The Only-Objects-Float Rule.** A card, panel or button never carries a shadow. Shadow belongs to an object lying on the page (glasses, a dealt card, a lens).

## Shapes

Generously rounded rectangles and circles, echoing lenses. Every card and panel uses the same large corner; a photo set inside a dark panel uses a slightly smaller inset corner so the two radii stay concentric. Buttons, icon discs, the brand-logo rings and the carousel dots are full circles or pills. The lens motif recurs as literal circles: the trial-lens clip, the frames mark (two rings and a bridge), the offer's pair mark (one solid lens, one dashed), and the coupon perforation's half-circle notches.

## Components

### Buttons
Tactile pills with a round arrow disc riding at the right edge.
- **Shape:** Full pill, 48px tall, 24px left padding, 6px right padding around a 36px disc.
- **Primary (emerald):** Emerald with white label; the disc is gold with an emerald-deep arrow. Used for "Hívjon minket" and route planning.
- **Light:** White pill with an emerald-deep label and an emerald disc; used on photographs and dark panels.
- **Line:** Hairline outline in the current colour at 25%, faint disc; the secondary action beside a primary one.
- **Call:** Phone numbers in the call-to-action panel are 64px pills in bold 20px tabular type; the first is gold with an emerald-deep phone disc, the second a hairline pill.
- **Hover / Focus:** Background steps one tone (emerald to emerald-2, gold to gold-soft, white to mint paper) over 200ms; the disc nudges 2px right. Focus is a 2px gold outline offset 3px.

### Cards / Containers
- **Corner Style:** 28px; inset photos 22px.
- **Photo card:** Full-bleed photograph under an emerald-deep gradient rising from the bottom (to 85–90%), white title and a light pill or arrow disc at the foot; the photo scales 2–4% on hover over 700ms.
- **Panel:** Emerald-deep ground, white text, 32–64px padding, a photo or map inset on the right in a 22px-corner frame. Used for the eye doctor, the call-to-action, and the spec sheet section.
- **Quiet card:** Mint paper ground, ink text; or white with a hairline border that warms to emerald at 30% and mint paper on hover (patient notices).
- **Figure card:** A large figure set as type is the card's image (1+1, −20%, 0 Ft, "2. szombat").
- **Shadow Strategy:** None (see Elevation).

### Chips
- **Caption chip:** A solid white 18px-corner chip inset 12px from a picture card's foot, carrying name (15px semibold) and kind (13px, ink 60%) with an emerald arrow disc.
- **Status pill:** White pill, 13px semibold emerald text, on a mint-paper card ("Meghosszabbítva").
- **Photo chip:** A small round photo set inside a line of large type, sized in em so it reads as a word.

### Navigation
Fixed 68px header, white, logo (ink) left, centred links at xl. Links are 14.5px semibold, ink at 75%, emerald when hovered or active. Below xl, a 36px hairline square menu button opens a full-height white sheet with 28px display links divided by hairlines. On scroll the header gains its hairline and soft shadow.

### Footer
Emerald-deep, white logo, four columns with quiet 13px column titles (white at 45%) and 15px links, the shop name set huge in white at 6% opacity across the bottom.

### Lens Title (signature)
The subpage opening. The page name fills the column on one line in emerald-deep, blurred until the visitor scrolls (220px brings it fully sharp). A circular trial lens (radius about 0.58 of the type size) drifts across it on its own and follows a mouse pointer; through it the word is sharp and white over the page's photo dimmed with emerald-deep at 45%. The rim is a 6px emerald-deep ring inside a slowly turning gold scale of 72 ticks.

### Home Opening (signature)
"Szolane" spans the content width with "OPTIKA" spaced small at its upper right (lifted above the cap line on phones, clear of the frame), both rising letter by letter out of blur. A dark tortoiseshell frame (the client-supplied hero_glass.png) overlaps the lower half; each lens shows the name magnified 1.14x behind it and the pair drifts with the pointer (on its own on touch). Slogan bottom left, the two pill buttons bottom right.

### Spec Sheet
The same glasses on emerald-deep with a soft emerald-2 pool behind them; four hairlines (white at 40%) draw in from gold-soft dots on the frame to labelled parts. On small screens the callouts become a two-column list with hairline tops and gold-soft dots.

### Motion
One ease everywhere (cubic-bezier(0.22, 1, 0.36, 1)). Focus pull on a page's opening picture (blur 18px and 108% scale to sharp, 1.8s). Scroll-driven focus-in on cards and headlines (blur 8px, 28px rise, opacity) where view timelines exist; otherwise shown sharp. Letter rise on the home name (60ms stagger). The first-visit opening on emerald-deep plays once per visitor and pauses all page entrances beneath it until its lenses open; it hides itself after 7s if script fails. All of it collapses under reduced motion.

## Do's and Don'ts

### Do:
- **Do** open every subpage with the page hero and its lens title, and close it with the call-to-action panel.
- **Do** keep each box to emerald (one depth) and white, with gold as one pinpoint: a dot, a rim, a figure, or the single phone button.
- **Do** use the 28px corner for every card and panel and 22px for photos inset inside them.
- **Do** set numbers that matter (prices, dates, offers) as large tight figures in tabular numerals instead of putting them on badges.
- **Do** write headlines as short sentences ending in a full stop, addressing the reader as Ön.
- **Do** bring content in from soft focus to sharp, once, and respect reduced motion.
- **Do** use the shop's own photographs, Unsplash License stock (never Unsplash+), and brand campaign images supplied by the distributor only.

### Don't:
- **Don't** place a kicker, eyebrow or small category label above a headline.
- **Don't** use exclamation marks in interface copy.
- **Don't** fill a surface with gold or combine a gold field and a green field in one box.
- **Don't** put shadows on cards, panels or buttons; only floating objects cast them.
- **Don't** take brand imagery from the web or use stock that is not free-licence.
- **Don't** loop or repeat the focus gesture; it happens once per element.
