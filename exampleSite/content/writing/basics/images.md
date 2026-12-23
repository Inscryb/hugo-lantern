---
title: Images
description: Add pictures and captions.
weight: 2
---

Put pictures in `static` or `assets`, or next to the page's own file, and write the alt text in the brackets:

```md
![The settings page](/images/settings.png)
```

A title becomes a caption when the picture is in a paragraph of its own and Hugo doesn't wrap single images in a paragraph:

```toml {title="hugo.toml"}
[markup.goldmark.parser]
  wrapStandAloneImageWithinParagraph = false
```

```md
![The settings page](/images/settings.png "Where to change your plan")
```

> [!NOTE]
> Alt text describes the picture to people who can't see it. Say what matters in the picture, not that it is one.
