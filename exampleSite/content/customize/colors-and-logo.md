---
title: Colors and logo
description: Set the accent color, add a logo and change any other color.
weight: 1
---

## Accent color

The accent marks the header line, the current page and main buttons.

```toml {title="hugo.toml"}
[params]
  accentColor = "#ffb938"
```

Button text on the accent is dark. With a dark accent, set `--on-accent` to a light color as shown below.

## Logo and icon

Put the files in `assets` or `static` and name them:

```toml {title="hugo.toml"}
[params]
  logo = "images/logo.svg"
  favicon = "images/icon.svg"
```

## Light and dark

`colorScheme` is `auto`, `light` or `dark`. Readers can choose for themselves with the button in the header.

## Other colors

Create `assets/css/custom.css` in your site. It loads last, so its rules win. Each color has a light and a dark value:

```css {title="assets/css/custom.css"}
:root {
  --link: light-dark(#00607a, #7fd8f0);
  --on-accent: #ffffff;
}
```

The full list is in the theme's `assets/css/tokens.css`.
