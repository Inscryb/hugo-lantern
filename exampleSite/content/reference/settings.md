---
title: Settings
description: What you can set under params in your site's settings.
weight: 1
---

| Setting | Default | What it does |
| --- | --- | --- |
| `description` | | Default description for search engines and the home page |
| `accentColor` | `#ffb938` | Accent color |
| `colorScheme` | `auto` | `auto`, `light` or `dark` |
| `logo` | lantern | Logo in the header |
| `favicon` | lantern | Browser tab icon |
| `heroImage` | lantern | Picture on the home page |
| `search` | `true` | Search box and search index |
| `copyMarkdown` | `true` | "Copy as Markdown" on articles |
| `editURL` | | Start of the "Edit this page" address |
| `showLastUpdated` | `false` | Date under articles |
| `headerButton.label`, `headerButton.url` | | Button in the header |
| `versions` | | Version picker: a list of `name`, `url` and `current` |
| `versionLabel` | Version | Name of the version picker |
| `feedback.action` | | Address that receives the feedback form |

> [!IMPORTANT]
> With `copyMarkdown` on, each article's Markdown is published as written, including any HTML comments. Turn it off if your files hold private notes.

## Add your own tags

Create these files in your site to add HTML to every page, such as an analytics script:

- `layouts/_partials/custom/head-end.html`, before `</head>`
- `layouts/_partials/custom/body-end.html`, before `</body>`
