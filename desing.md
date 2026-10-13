# Design System — Dark Podcast / Audio UI

> Reverse-engineered from the supplied reference image. The goal is to preserve the visual language rather than reproduce any single screen pixel-for-pixel.

## 1. Visual Direction

The UI uses a **dark premium audio / podcast aesthetic** with a nearly-black navy base, vivid violet accents, soft magenta-to-orange promotional gradients, rounded cards, and restrained glow effects.

### Core traits

- Dark navy / black application background.
- Elevated surfaces are slightly lighter than the page background.
- Purple is the primary interaction color.
- Pink / magenta is used as an energetic secondary accent.
- Promotional cards can use vivid purple → magenta → coral/orange gradients.
- Corners are consistently rounded and soft.
- Borders are subtle or omitted entirely.
- Shadows are low-opacity and diffused rather than hard.
- Typography is clean, geometric, and high-contrast.
- White is reserved for primary text and important icons.
- Secondary labels use cool gray-lavender.
- Active navigation is indicated using purple plus a small glow / filled indicator.

---

# 2. Color Tokens

## Background

| Token | Suggested value | Usage |
|---|---:|---|
| `--bg-app` | `#080B17` | Main app background |
| `--bg-app-deep` | `#050711` | Deepest background / splash |
| `--bg-nav` | `#0C1020` | Top / bottom navigation |
| `--bg-surface` | `#111629` | Default card / elevated panel |
| `--bg-surface-2` | `#171C31` | Hover / active surface |
| `--bg-input` | `#14192B` | Search / input field |

## Brand / Accent

| Token | Suggested value | Usage |
|---|---:|---|
| `--purple-300` | `#C477FF` | Light purple highlight |
| `--purple-400` | `#AB4CFF` | Primary accent |
| `--purple-500` | `#8D32FF` | Buttons / active state |
| `--purple-600` | `#6E21DB` | Pressed state |
| `--pink-400` | `#F044AE` | Accent / badges |
| `--pink-500` | `#E42A91` | Secondary gradient |
| `--coral-400` | `#FF7A6D` | Promo gradient ending |

## Text

| Token | Suggested value | Usage |
|---|---:|---|
| `--text-primary` | `#F7F8FF` | Headings / main text |
| `--text-secondary` | `#B6BCD0` | Descriptions / metadata |
| `--text-muted` | `#777F98` | Inactive icons / captions |
| `--text-disabled` | `#50576D` | Disabled state |
| `--text-on-accent` | `#FFFFFF` | Text on purple / gradient |

## Stroke / Divider

| Token | Suggested value | Usage |
|---|---:|---|
| `--stroke-soft` | `rgba(255,255,255,.06)` | Default stroke |
| `--stroke-medium` | `rgba(255,255,255,.10)` | Inputs / stronger separators |
| `--stroke-accent` | `rgba(171,76,255,.55)` | Active / focus border |

---

# 3. Gradient Tokens

## Brand gradient

```css
linear-gradient(135deg, #8D32FF 0%, #B13CF0 48%, #E642A1 100%)
```

Use for:
- Primary CTA buttons
- Selected state chips
- Small accent surfaces

## Promotional gradient

```css
linear-gradient(120deg, #6F2BDF 0%, #B337D0 48%, #FF7B6C 100%)
```

Use for:
- Subscription / premium hero cards
- Featured content card backgrounds

## Soft ambient purple glow

```css
radial-gradient(circle, rgba(145, 52, 255, .28) 0%, rgba(145, 52, 255, 0) 68%)
```

Use sparingly behind hero artwork, microphone objects, or active UI.

---

# 4. Surface System

## Surface A — App Background

- Color: `var(--bg-app)`
- No border.
- No visible shadow.
- Main canvas for all screens.

## Surface B — Navigation Bar

- Color: `var(--bg-nav)`
- Border: optional `1px solid rgba(255,255,255,.03)`
- Radius: `18–22px` when floating inside mockups.
- Bottom nav uses compact icon + label groups.

## Surface C — Standard Card

- Color: `var(--bg-surface)`
- Radius: `14–16px`
- Border: `1px solid var(--stroke-soft)` or none.
- Shadow: minimal.

Suggested shadow:

```css
0 8px 24px rgba(0,0,0,.18)
```

## Surface D — Featured / Promo Card

- Background: promotional gradient.
- Radius: `16–18px`
- Text aligned left.
- Product / illustration anchored on right.
- Use slight inner light via semi-transparent highlight overlay.

## Surface E — Media Artwork Card

- Dark thumbnail / image surface.
- Radius: `12–14px`
- Optional tag at top-left.
- Circular play button at bottom-right or vertically centered on the right edge.
- Metadata uses 1–2 compact lines.

## Surface F — Player Card

- Color: `#101529` or `var(--bg-surface)`
- Radius: `14–16px`
- Contains thumbnail + title + creator + player controls.
- Use white circular play button as a strong contrast anchor.

---

# 5. Radius Scale

```text
xs     8px    badges / pills / tiny controls
sm    10px    icon buttons / mini cards
md    14px    standard cards / fields
lg    16px    content cards
xl    20px    navigation / large promos
2xl   28px    hero buttons / full-width CTA
full  999px   pills / avatars / round controls
```

---

# 6. Spacing Scale

Base spacing unit: **4px**

```text
1 = 4px
2 = 8px
3 = 12px
4 = 16px
5 = 20px
6 = 24px
8 = 32px
10 = 40px
12 = 48px
```

Reference layout behavior:

- Screen horizontal padding: `18–22px`
- Section gap: `20–28px`
- Card gap: `10–14px`
- Internal card padding: `12–18px`
- Nav item gap: `24–34px`

---

# 7. Typography

Recommended font families:

```css
font-family: Inter, Manrope, "SF Pro Display", "Segoe UI", sans-serif;
```

## Scale

| Role | Size | Weight | Line height |
|---|---:|---:|---:|
| Hero title | 28–32px | 700 | 1.10 |
| Screen title | 22–26px | 700 | 1.15 |
| Section title | 17–19px | 650–700 | 1.25 |
| Card title | 14–16px | 600–650 | 1.30 |
| Body | 12–14px | 400–500 | 1.45 |
| Caption | 10–12px | 500 | 1.35 |
| Nav label | 9–11px | 500–600 | 1.20 |

Text hierarchy:

1. White / almost-white = primary heading.
2. Gray-lavender = body / metadata.
3. Purple = accent words, links, active state.
4. Pink / coral = badge or urgency state only.

---

# 8. Buttons

## Primary Button

Visual:
- Filled purple / purple-magenta gradient.
- White text.
- Rounded pill or 12–14px radius.
- Strong contrast.

Recommended:

```text
height: 44–48px
padding-inline: 18–22px
radius: 14px or full pill
font-size: 13–14px
font-weight: 600
```

States:
- Hover: slightly brighter.
- Pressed: shift toward `--purple-600`.
- Focus: 2px soft purple ring.

## Secondary Button

- White or near-white fill.
- Dark navy text.
- Used on promotional cards.

## Icon Button

- 36–40px square.
- Circular or 10–12px radius.
- Background `rgba(255,255,255,.04)`.
- Icon gray → white/purple on hover.

## Circular Play Button

- White filled circle.
- Dark play icon.
- Strongest micro-CTA in media cards.

Typical size:

```text
small: 28px
medium: 34px
large: 42px
```

---

# 9. Inputs / Search

Search field styling:

- Height: `42–46px`
- Background: `var(--bg-input)`
- Radius: `12–14px`
- Border: subtle.
- Left search icon in muted gray.
- Placeholder: `var(--text-muted)`
- Search action can be a square purple button attached at the right.

Focus state:

```css
border-color: rgba(171,76,255,.45);
box-shadow: 0 0 0 3px rgba(141,50,255,.12);
```

---

# 10. Navigation

## Bottom Navigation

Structure per item:

```text
icon
label
```

Inactive:
- Icon: `var(--text-muted)`
- Label: `var(--text-muted)`

Active:
- Icon: purple.
- Label: light purple / white.
- Optional tiny glow / indicator behind icon.

Suggested item width: `48–60px`.

## Top Navigation / Tabs

- Selected tab uses white text + thin underline or purple icon.
- Unselected uses muted gray.
- Avoid large pills unless needed.

---

# 11. Badges / Chips

Badge style:
- Rounded pill.
- Tiny font `9–10px`.
- Padding `4px 7px`.
- Semi-opaque white or pink fill.

Examples:

```text
Time badge: white / translucent
LIVE badge: pink-red
Premium badge: purple
```

---

# 12. Media Cards

## Compact Media Card

```text
thumbnail
badge top-left
play control right/bottom-right
title
creator / metadata
```

- Image ratio: roughly `1:1` to `4:3`.
- Card background almost merges with app surface.
- Text sits below image with small vertical rhythm.

## Horizontal Player

```text
[thumbnail] [title + creator] [previous] [play] [next]
```

- Strong white play circle.
- Side controls are minimal line icons.

---

# 13. Hero / Promotional Cards

Composition:

```text
left column:
  eyebrow / icon
  headline
  support text
  CTA

right column:
  product / microphone / headphone artwork
```

Rules:
- Use gradient as background, not glow everywhere.
- Keep at least 30–40% negative space around artwork.
- Text remains left aligned.
- Use white headline and CTA with high contrast.

---

# 14. Audio Visualization UI

The reference uses waveform / equalizer motifs as visual branding.

Style:
- Thin vertical waveform bars or mirrored audio waveform.
- Purple + blue/violet gradient.
- Low opacity in the background.
- Stronger near central artwork.

Avoid:
- Thick neon strokes.
- Excessive bloom.
- More than 1–2 glow layers.

---

# 15. Shadow & Glow Tokens

Recommended shadows:

```css
--shadow-card: 0 8px 24px rgba(0,0,0,.18);
--shadow-float: 0 12px 32px rgba(0,0,0,.28);
--shadow-purple: 0 0 20px rgba(141,50,255,.20);
--shadow-purple-strong: 0 0 32px rgba(141,50,255,.28);
```

Use glow only on:
- Active search action
- Hero microphone / headphone artwork
- Active nav icon
- Main CTA

---

# 16. Component Recipes

## `.surface-card`

```text
background: --bg-surface
radius: 16px
border: 1px solid --stroke-soft
padding: 14–16px
```

## `.surface-promo`

```text
background: promo gradient
radius: 16–18px
padding: 18–22px
overflow: hidden
```

## `.surface-nav`

```text
background: --bg-nav
radius: 18–20px
padding: 10–14px
```

## `.btn-primary`

```text
background: brand gradient
height: 44px
radius: 14px
font-weight: 600
```

## `.btn-secondary`

```text
background: #fff
color: #101425
height: 40–44px
radius: 12px
```

## `.btn-icon`

```text
background: rgba(255,255,255,.04)
width/height: 38px
radius: 12px
```

## `.btn-play`

```text
background: #fff
color: #0A0D18
radius: 999px
```

---

# 17. Interaction Rules

- Hover brightness change: `+4–8%`, not dramatic.
- Do not scale cards more than `1.01`.
- Button press can scale to `0.98`.
- Animate opacity / transform over `160–220ms`.
- Focus rings should use purple at low opacity.

Recommended easing:

```css
cubic-bezier(.2,.8,.2,1)
```

---

# 18. Responsive Rules

Mobile-first baseline:

```text
screen padding: 18px
single-column content
2-up media cards when space allows
bottom nav fixed / sticky
promo card stacks text and image if < 360px
```

Tablet / desktop:

```text
max content width: 1100–1280px
2–4 column media grid
hero cards become horizontal
larger spacing while preserving compact density
```

---

# 19. Do / Don't

## Do

- Keep surfaces dark and low contrast.
- Use white only where hierarchy matters.
- Use purple as the dominant interactive accent.
- Keep glows controlled and localized.
- Use strong image/artwork focal points.
- Preserve soft rounded geometry throughout.

## Don't

- Do not use bright borders around every component.
- Do not make every card purple.
- Do not use heavy neon outer glow.
- Do not use pure black for every layer; use navy-black separation.
- Do not overuse gradients on normal content cards.
- Do not mix too many accent colors in one component.

---

# 20. Suggested Component Inventory

```text
AppShell
TopBar
BottomNav
NavItem
SearchField
IconButton
PrimaryButton
SecondaryButton
PlayButton
SurfaceCard
PromoCard
MediaCard
MediaGrid
MiniPlayer
LivePodcastCard
Badge
SectionHeader
WaveformBackdrop
HeroArtwork
```

This set is enough to reproduce the reference visual system consistently across multiple screens.
