---
title: Feedback and edit links
description: Ask readers whether an article helped, and let them suggest changes.
weight: 3
---

## Feedback form

Set the address that receives the form. The form is hidden until you do.

```toml {title="hugo.toml"}
[params.feedback]
  action = "https://forms.example.org/feedback"
```

Lantern sends a `POST` request with these fields, and shows a thank-you only after a successful answer:

| Field | Value |
| --- | --- |
| `helpful` | `yes` or `no` |
| `comment` | What the reader wrote, if anything |
| `page` | The article's full address |

The form's server must allow requests from your site (CORS).

## Edit link

Set the address of your `content` folder in the repository's editor:

```toml {title="hugo.toml"}
[params]
  editURL = "https://github.com/you/docs/edit/main/content"
```

## Last updated

Turn on `showLastUpdated`. With `enableGitInfo = true`, the date comes from the file's last commit.
