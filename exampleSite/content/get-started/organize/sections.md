---
title: Sections and order
description: How folders become the sidebar, and how to choose the order of pages.
weight: 1
---

The sidebar shows the main section a reader is in. It follows your folders:

```text
content/
├── get-started/          main section, with a landing page
│   ├── _index.md
│   └── setup/            group in the sidebar
│       ├── _index.md
│       └── install.md    article
└── writing/
```

## Choose the order

Pages are sorted by `weight`, lowest first. The previous and next links follow the same order.

## Use a shorter name in the sidebar

Set `linkTitle` when the full title is too long for the sidebar:

```yaml
title: Get started with Lantern
linkTitle: Get started
```

## Give a group its own page

Text you write in a group's `_index.md` appears on that group's page. The sidebar then shows an **Overview** link at the top of the group.
