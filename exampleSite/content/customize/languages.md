---
title: Languages
description: Offer your docs in more than one language.
weight: 4
---

Add each language to your settings and give it a content folder:

```toml {title="hugo.toml"}
[languages.en]
  locale = "en-US"
  label = "English"
  weight = 1
  contentDir = "content/en"

[languages.es]
  locale = "es-ES"
  label = "Español"
  weight = 2
  contentDir = "content/es"
```

A language picker appears on pages that have a translation. Each language gets its own search index.

## Translate the interface

Lantern comes with English. For another language, copy the theme's `i18n/en.toml` to `i18n/es.toml` in your site and translate the values.
