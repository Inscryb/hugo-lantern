# Lantern

A documentation theme for [Hugo](https://gohugo.io/), with landing pages for each section, a sidebar, instant search, and light and dark modes.

![Lantern's home page](images/screenshot.png)

## Features

- Home page with a large search box, recommended articles and columns of links
- Landing page for each main section, with a category filter
- Article pages with a sidebar, breadcrumbs, "In this article", and previous and next links
- Search that runs in the browser, with no service to sign up for
- Light and dark modes that follow the reader's system, or their own choice
- GitHub-style alerts, code blocks with copy buttons, tabs and cards
- "Copy as Markdown" on every article
- Optional version picker, language picker, feedback form and edit links

Lantern is plain CSS and JavaScript. It needs no Node.js, Sass or outside services.

## Install

You need Hugo 0.158 or later.

1. Put the theme in your site's `themes/hugo-lantern` folder.
2. Add `theme = "hugo-lantern"` to your site's `hugo.toml`.
3. Run `hugo server`.

For a working start, copy the contents of `exampleSite` into your site and remove the `themesDir` line from its `hugo.toml`.

## See the example site

```sh
cd exampleSite
hugo server
```

The example site is also the documentation: writing pages, menus, colors, languages and every setting.

## License

[MIT](LICENSE)
