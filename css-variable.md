# CSS Variables — Dark Podcast UI

```css
:root {
  /* =========================
     COLOR — BACKGROUND
  ========================= */
  --bg-app: #080b17;
  --bg-app-deep: #050711;
  --bg-nav: #0c1020;
  --bg-surface: #111629;
  --bg-surface-2: #171c31;
  --bg-input: #14192b;

  /* =========================
     COLOR — BRAND
  ========================= */
  --purple-300: #c477ff;
  --purple-400: #ab4cff;
  --purple-500: #8d32ff;
  --purple-600: #6e21db;

  --pink-400: #f044ae;
  --pink-500: #e42a91;
  --coral-400: #ff7a6d;

  /* =========================
     COLOR — TEXT
  ========================= */
  --text-primary: #f7f8ff;
  --text-secondary: #b6bcd0;
  --text-muted: #777f98;
  --text-disabled: #50576d;
  --text-on-accent: #ffffff;

  /* =========================
     COLOR — STROKE
  ========================= */
  --stroke-soft: rgba(255, 255, 255, 0.06);
  --stroke-medium: rgba(255, 255, 255, 0.10);
  --stroke-accent: rgba(171, 76, 255, 0.55);

  /* =========================
     GRADIENT
  ========================= */
  --gradient-brand: linear-gradient(
    135deg,
    #8d32ff 0%,
    #b13cf0 48%,
    #e642a1 100%
  );

  --gradient-promo: linear-gradient(
    120deg,
    #6f2bdf 0%,
    #b337d0 48%,
    #ff7b6c 100%
  );

  --gradient-purple-soft: linear-gradient(
    135deg,
    rgba(141, 50, 255, 0.22),
    rgba(228, 42, 145, 0.10)
  );

  --gradient-ambient-purple: radial-gradient(
    circle,
    rgba(145, 52, 255, 0.28) 0%,
    rgba(145, 52, 255, 0) 68%
  );

  /* =========================
     SHADOW
  ========================= */
  --shadow-card: 0 8px 24px rgba(0, 0, 0, 0.18);
  --shadow-float: 0 12px 32px rgba(0, 0, 0, 0.28);
  --shadow-purple: 0 0 20px rgba(141, 50, 255, 0.20);
  --shadow-purple-strong: 0 0 32px rgba(141, 50, 255, 0.28);

  /* =========================
     RADIUS
  ========================= */
  --radius-xs: 8px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-2xl: 28px;
  --radius-full: 999px;

  /* =========================
     SPACING
  ========================= */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;

  /* =========================
     TYPE
  ========================= */
  --font-sans: Inter, Manrope, "SF Pro Display", "Segoe UI", sans-serif;

  --fs-xs: 10px;
  --fs-sm: 12px;
  --fs-md: 14px;
  --fs-lg: 16px;
  --fs-xl: 18px;
  --fs-2xl: 24px;
  --fs-3xl: 30px;

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;

  --lh-tight: 1.1;
  --lh-title: 1.2;
  --lh-body: 1.45;

  /* =========================
     COMPONENT SIZE
  ========================= */
  --control-sm: 34px;
  --control-md: 40px;
  --control-lg: 46px;

  --icon-sm: 16px;
  --icon-md: 20px;
  --icon-lg: 24px;

  /* =========================
     MOTION
  ========================= */
  --duration-fast: 160ms;
  --duration-normal: 220ms;
  --ease-ui: cubic-bezier(.2, .8, .2, 1);
}
```

## Surface presets

```css
.surface-card {
  background: var(--bg-surface);
  border: 1px solid var(--stroke-soft);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}

.surface-card--flat {
  background: var(--bg-surface);
  border: 0;
  border-radius: var(--radius-lg);
}

.surface-nav {
  background: var(--bg-nav);
  border: 1px solid rgba(255,255,255,.03);
  border-radius: var(--radius-xl);
}

.surface-input {
  background: var(--bg-input);
  border: 1px solid var(--stroke-soft);
  border-radius: var(--radius-md);
}

.surface-promo {
  background: var(--gradient-promo);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
```

## Button presets

```css
.btn {
  min-height: var(--control-lg);
  padding-inline: 18px;
  border: 0;
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  font-size: var(--fs-md);
  font-weight: var(--fw-semibold);
  transition:
    transform var(--duration-fast) var(--ease-ui),
    filter var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-normal) var(--ease-ui);
}

.btn:active {
  transform: scale(.98);
}

.btn-primary {
  color: var(--text-on-accent);
  background: var(--gradient-brand);
  box-shadow: var(--shadow-purple);
}

.btn-primary:hover {
  filter: brightness(1.07);
  box-shadow: var(--shadow-purple-strong);
}

.btn-secondary {
  color: #101425;
  background: #ffffff;
}

.btn-ghost {
  color: var(--text-secondary);
  background: rgba(255,255,255,.04);
}

.btn-icon {
  width: var(--control-md);
  height: var(--control-md);
  padding: 0;
  display: inline-grid;
  place-items: center;
  color: var(--text-secondary);
  background: rgba(255,255,255,.04);
  border-radius: var(--radius-sm);
}

.btn-play {
  width: var(--control-md);
  height: var(--control-md);
  padding: 0;
  display: inline-grid;
  place-items: center;
  color: #0a0d18;
  background: #ffffff;
  border-radius: var(--radius-full);
}
```

## Input presets

```css
.input {
  min-height: var(--control-lg);
  width: 100%;
  padding: 0 14px;
  color: var(--text-primary);
  background: var(--bg-input);
  border: 1px solid var(--stroke-soft);
  border-radius: var(--radius-md);
  outline: none;
  transition:
    border-color var(--duration-fast) var(--ease-ui),
    box-shadow var(--duration-fast) var(--ease-ui);
}

.input::placeholder {
  color: var(--text-muted);
}

.input:focus {
  border-color: rgba(171,76,255,.45);
  box-shadow: 0 0 0 3px rgba(141,50,255,.12);
}
```

## Badge presets

```css
.badge {
  display: inline-flex;
  align-items: center;
  min-height: 20px;
  padding: 0 7px;
  border-radius: var(--radius-full);
  font-size: var(--fs-xs);
  font-weight: var(--fw-medium);
}

.badge-light {
  color: #101425;
  background: rgba(255,255,255,.9);
}

.badge-live {
  color: #fff;
  background: var(--pink-500);
}

.badge-premium {
  color: #fff;
  background: var(--purple-500);
}
```

## Navigation states

```css
.nav-item {
  color: var(--text-muted);
  transition: color var(--duration-fast) var(--ease-ui);
}

.nav-item:hover {
  color: var(--text-secondary);
}

.nav-item[data-active="true"] {
  color: var(--purple-300);
}

.nav-item[data-active="true"] .nav-icon {
  filter: drop-shadow(0 0 8px rgba(171,76,255,.30));
}
```

## Suggested utility tokens for Tailwind / CSS-in-JS mapping

```text
bg.app        -> var(--bg-app)
bg.nav        -> var(--bg-nav)
bg.surface    -> var(--bg-surface)
bg.surface2   -> var(--bg-surface-2)
bg.input      -> var(--bg-input)

text.primary   -> var(--text-primary)
text.secondary -> var(--text-secondary)
text.muted     -> var(--text-muted)

accent.purple  -> var(--purple-500)
accent.pink    -> var(--pink-500)

radius.card    -> var(--radius-lg)
radius.nav     -> var(--radius-xl)
radius.control -> var(--radius-md)
```
