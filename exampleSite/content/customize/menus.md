---
title: Menus
description: Fill the header, the home page, the footer and the help links.
weight: 2
---

Lantern shows four menus:

| Menu | Where it appears |
| --- | --- |
| `main` | Header |
| `home` | Columns on the home page |
| `support` | "Help and support" under each article |
| `footer` | Footer |

## Home page columns

Top-level entries of the `home` menu are the column titles. Their sub-items are the links.

```toml {title="hugo.toml"}
[[menus.home]]
  identifier = "start"
  name = "Get started"
  weight = 1

[[menus.home]]
  parent = "start"
  name = "Install"
  pageRef = "/get-started/setup/install"
```

Without a `home` menu, the home page lists your sections and what is in them.

## Version picker

List the versions of your docs to show a picker in the header:

```toml {title="hugo.toml"}
[[params.versions]]
  name = "2.x"
  url = "/"
  current = true

[[params.versions]]
  name = "1.x"
  url = "https://v1.example.org/"
```

Set `versionLabel` to call it something else, such as "Plan".
