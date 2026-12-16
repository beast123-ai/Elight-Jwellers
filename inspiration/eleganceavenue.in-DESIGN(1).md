---
version: alpha
name: Elegance Avenue
description: A refined jewelry storefront with editorial serif typography, generous whitespace, and warm luxury accents.
colors:
  primary: "#4B2410"
  secondary: "#1A9C4D"
  tertiary: "#E5E7EB"
  neutral: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#0E0E0E"
  muted: "#6B7280"
  border: "#E5E7EB"
  accent: "#1A9C4D"
  error: "#B91C1C"
typography:
  headline-display:
    fontFamily: Newsreader
    fontSize: 40px
    fontWeight: 300
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg:
    fontFamily: Newsreader
    fontSize: 31px
    fontWeight: 300
    lineHeight: 37px
    letterSpacing: 0px
  headline-md:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: 300
    lineHeight: 26.4px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Newsreader
    fontSize: 18px
    fontWeight: 300
    lineHeight: 19.6px
    letterSpacing: 0px
  body-lg:
    fontFamily: Newsreader
    fontSize: 16px
    fontWeight: 300
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: Newsreader
    fontSize: 14px
    fontWeight: 300
    lineHeight: 19.6px
    letterSpacing: 0px
  body-sm:
    fontFamily: Newsreader
    fontSize: 12px
    fontWeight: 300
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: Newsreader
    fontSize: 14px
    fontWeight: 400
    lineHeight: 19.6px
    letterSpacing: 0px
  label-md:
    fontFamily: Newsreader
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-sm:
    fontFamily: Arial
    fontSize: 14px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  nav-link:
    fontFamily: Newsreader
    fontSize: 14px
    fontWeight: 400
    lineHeight: 19.6px
    letterSpacing: 0px
  utility:
    fontFamily: Newsreader
    fontSize: 12px
    fontWeight: 300
    lineHeight: 16px
    letterSpacing: 0px
  overline:
    fontFamily: Newsreader
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  xs: 6px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 24px
  section: 48px
  page: 64px
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    minHeight: 40px
  button-primary-hover:
    backgroundColor: "#168343"
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    minHeight: 40px
  button-tertiary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.none}"
    padding: 0px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 12px 14px
  chip:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    padding: 6px 12px
---

# Elegance Avenue

## Overview
Elegance Avenue feels refined, feminine, and editorial, with the polish of a premium jewelry label rather than a trend-driven storefront. The composition is spacious and calm, letting product photography and serif typography carry most of the personality. The tone is luxurious but approachable, with a warm earthy accent that keeps the experience grounded and trustworthy.

## Colors
- **Primary (#4B2410):** A deep cocoa-brown used for the brand’s most luxurious moments, including large display text, announcement bars, and strong contrast surfaces.
- **Secondary (#1A9C4D):** A vivid green used sparingly for utility and conversion moments, especially primary action states and support prompts like contact or chat affordances.
- **Neutral (#FFFFFF):** The dominant canvas color, giving the site a clean boutique feel and allowing jewelry imagery to remain the focus.
- **On-surface (#0E0E0E):** The main text color, used for navigation, icons, and body copy when strong readability is needed.
- **Tertiary (#E5E7EB):** A soft light gray for borders, dividers, and subtle chip backgrounds, preserving the airy aesthetic without heavy outlines.
- **Border (#E5E7EB):** The structural line color for cards and container edges; it stays understated so the interface remains flat and elegant.
- **Muted (#6B7280):** A supporting gray for secondary text and less prominent utility information.
- **Error (#B91C1C):** Reserved for validation and destructive states; it should appear rarely so the brand palette stays calm and premium.

## Typography
The typography system is anchored by Newsreader, a high-contrast serif that gives the site its editorial, fashion-magazine character. Headlines use light weights, especially 300, which creates an elegant and delicate tone; this works well for hero banners, section titles, and product storytelling. Body text also uses Newsreader, keeping the entire experience cohesive and sophisticated, while small utility UI may switch to Arial for dense controls like primary buttons.

Uppercase is used sparingly and more as a visual emphasis device than a functional pattern. Letter spacing stays mostly neutral, with only very small overline-style tracking when necessary. The hierarchy should feel graceful rather than loud: larger sizes for emotional messaging, smaller sizes for navigation and metadata.

## Layout
The layout is spacious and centered, with a strong preference for horizontal breathing room over dense content stacking. Sections use clear vertical separation, with a rhythm built around the 6px, 16px, 24px, 32px, and 48px spacing scale. Page edges and major content blocks should maintain generous padding so imagery and typography can breathe.

The site behaves like a fixed-width editorial storefront rather than a compact utility app. Navigation is aligned in a clean band, while hero and collection sections stretch wider to support photography. Cards and product tiles should keep 16px internal padding and consistent gutters so the page feels curated rather than crowded.

## Elevation & Depth
The interface is intentionally flat and minimal in depth. Instead of relying on heavy shadows, hierarchy comes from whitespace, strong photography, tonal contrast, and thin borders. When elevation is needed, keep it subtle and functional; cards may use a light 1px border in #E5E7EB, but they should not feel boxed-in or heavy.

Prominent UI moments, like floating contact actions, can use stronger contrast and a compact shape to separate themselves from the content without introducing dramatic shadow systems. Overall, the design should stay crisp and light.

## Shapes
The shape language is soft and restrained. Most containers use small radii in the 4px to 8px range, which gives the brand a polished but not playful feel. Buttons and cards should read as refined, with minimal rounding rather than pill-heavy or cartoonish forms.

Full rounding is acceptable only for chips and status tokens. The overall impression should remain architectural and clean, matching the premium jewelry positioning.

## Components
Buttons should feel understated and conversion-focused. `button-primary` uses the green accent fill with white text, a 6px radius, and compact 8px 16px padding. It is best for high-priority actions such as cart, checkout, or contact prompts. `button-secondary` should be outlined or lightly framed with the dark text color and smaller rounded corners, while `button-tertiary` should look like a text-only link for secondary navigation. Hover states should darken or intensify slightly, not animate aggressively.

Cards should use the `card` treatment: white background, 1px border, 16px padding, and an 8px radius. They should feel like quiet product frames rather than elevated panels. Avoid heavy shadows or dense internal chrome.

Inputs should be simple and consistent, with a white background, dark text, 12px 14px padding, and a 4px to 6px radius. Focus states should be clear but elegant, using border color or subtle contrast rather than glow effects. Keep labels concise and aligned with the serif tone of the rest of the system.

Chips should be compact, rounded, and low-contrast. Use the `chip` style with a full radius and a muted tertiary background so filters and tags remain secondary to the products.

Navigation links and utility actions should use the `nav-link`, `label-md`, or `body-md` treatments depending on prominence. They should remain simple, text-first, and evenly spaced. The announcement bar can use `utility` or `overline` styling for its small, repeated messaging.

## Do's and Don'ts
- Do keep the experience spacious and editorial, with strong use of white space around navigation, hero imagery, and collection sections.
- Do use Newsreader for the brand voice in headlines and most body copy to preserve the refined jewelry aesthetic.
- Do reserve the green accent for action and utility moments so it stays meaningful and recognizable.
- Do keep borders and shadows subtle; let contrast, typography, and photography do the hierarchy work.
- Don't introduce heavy gradients, loud shadows, or glossy surfaces that would undermine the boutique feel.
- Don't use overly rounded pill shapes for primary containers or buttons; keep the geometry restrained.
- Don't mix too many font families in visible UI; avoid breaking the editorial consistency.
- Don't overcrowd sections with tightly packed content or dense control clusters.