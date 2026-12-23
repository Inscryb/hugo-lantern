---
title: Create your first page
linkTitle: First page
description: Every page is a Markdown file with a short block of settings on top.
weight: 2
---

## Add a section

The folders directly inside `content` are your main sections. Each has an `_index.md` file, which becomes the section's landing page.

```md {title="content/guides/_index.md"}
---
title: Guides
description: Step-by-step help with common tasks.
weight: 1
---
```

## Add an article

```md {title="content/guides/invite-people.md"}
---
title: Invite people
description: Give others access to your project.
weight: 1
---

Write your article here.
```

The description appears under the title, on landing pages and in search results. One plain sentence works best.

## Next steps

- [Arrange your sections](../organize/sections.md)
- [Learn the Markdown you can use](/writing/basics/markdown)
