---
title: Install Lantern
description: Add the theme to a new or existing Hugo site.
weight: 1
---

You need Hugo 0.158 or later. Lantern uses plain CSS and JavaScript, so there is no Node.js or Sass to install.

## Check your Hugo version

```sh
hugo version
```

## Add the theme

Put Lantern in your site's `themes` folder.

{{< tabs group="install" >}}
{{< tab "Git submodule" >}}
Replace `<repository>` with the address of the theme's repository.

```sh
git submodule add <repository> themes/hugo-lantern
```
{{< /tab >}}
{{< tab "Copy the files" >}}
Copy the whole theme into `themes/hugo-lantern`. To update later, replace that folder.
{{< /tab >}}
{{< /tabs >}}

Then name it in your site's settings:

```toml {title="hugo.toml"}
theme = "hugo-lantern"
```

## Start the site

```sh
hugo server
```

Open the address Hugo prints. The page reloads each time you save a file.

> [!TIP]
> Copy the `exampleSite` folder to begin with working menus, settings and pages.
