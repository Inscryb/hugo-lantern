---
title: Tabs and cards
description: Show one version of the steps at a time, or point to several pages at once.
weight: 3
---

## Tabs

{{< tabs group="os" >}}
{{< tab "macOS" >}}
```sh
brew install hugo
```
{{< /tab >}}
{{< tab "Windows" >}}
```powershell
winget install Hugo.Hugo.Extended
```
{{< /tab >}}
{{< tab "Linux" >}}
```sh
sudo snap install hugo
```
{{< /tab >}}
{{< /tabs >}}

```md
{{</* tabs group="os" */>}}
{{</* tab "macOS" */>}}
Steps for macOS.
{{</* /tab */>}}
{{</* tab "Windows" */>}}
Steps for Windows.
{{</* /tab */>}}
{{</* /tabs */>}}
```

Tabs with the same `group` switch together, and the reader's choice is remembered on other pages.

## Cards

{{< cards >}}
{{< card link="/writing/components/alerts" >}}Draw attention to something.{{< /card >}}
{{< card link="/writing/components/code" >}}Show code with a copy button.{{< /card >}}
{{< /cards >}}

```md
{{</* cards */>}}
{{</* card link="/writing/components/alerts" */>}}Draw attention to something.{{</* /card */>}}
{{</* card link="https://gohugo.io" title="Hugo" */>}}The site builder.{{</* /card */>}}
{{</* /cards */>}}
```

A card uses the title of the page it links to unless you set `title`.
