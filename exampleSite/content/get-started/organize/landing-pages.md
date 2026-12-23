---
title: Landing pages
description: Add buttons, a picture and recommended articles to a section's front page.
weight: 2
---

Main sections get a landing page with every article in the section, a category filter and a filter box. Add more through the section's `_index.md`:

```yaml {title="content/guides/_index.md"}
title: Guides
description: Step-by-step help with common tasks.
image: images/guides.png
actions:
  - label: Quickstart
    url: /guides/quickstart
  - label: Overview
    url: /guides/overview
recommended:
  - /guides/quickstart
  - /guides/invite-people
```

| Field | What it does |
| --- | --- |
| `actions` | Buttons under the description. The first one stands out. |
| `image` | A picture beside the title, from `assets`, `static` or the section's folder. |
| `recommended` | Articles to show first, in this order. |

The home page also accepts `recommended`.
