---
title: Markdown basics
description: Headings, lists, links and tables as they look in Lantern.
weight: 1
---

## Text

Make words **bold** or *italic*, ~~cross them out~~, or mark `code`.

> A quotation stands apart from your own words.

## Headings

Start with `##`, because the page title is already the first-level heading. Second- and third-level headings appear under "In this article".

### A third-level heading

Point at any heading to get a link to it.

## Lists

1. Numbered lists suit steps.
2. Keep one action in each step.
   - Details can go in a nested list.
   - Nested lists stay readable.
3. Finish with the result to expect.

## Links

Link to a page by its path, or by its file name:

```md
[Alerts](/writing/components/alerts)
[Images](images.md)
```

Hugo warns you during the build when a link to a `.md` file leads nowhere.

## Tables

| Plan | Seats | Support |
| :--- | ---: | --- |
| Free | 3 | Community |
| Team | 25 | Email |
| Business | 100 | Email and phone |

Wide tables scroll sideways on small screens.
