---
title: "Example: everything you can put in a post"
date: 2026-12-27T10:00:00-06:00
draft: true
description: "A formatting reference. It stays a draft, so it only shows in your local preview."
categories: [Examples]
tags: [markdown, reference]
---

Open this file next to the preview to see how each piece is written. Everything is plain Markdown unless noted.

## Text

You can use **bold**, *italic*, ~~strikethrough~~, `inline code` and [links](https://gohugo.io/). To link another post, use its folder name: [the welcome post]({{< relref "welcome-to-my-blog" >}}). The build fails if that post is missing, so these links can't break silently.

> A quote, for when someone said it better.

A sentence with a footnote.[^1]

[^1]: The note appears at the bottom of the post.

## Lists

- A bullet
- Another bullet
  - A nested one

1. First
2. Second

- [x] Done
- [ ] Not done

## Images

Put the image file in this post's folder and refer to it by name. This post's folder contains `chart.png`:

![A bar chart with four bars rising from left to right](chart.png)

An image named `featured.jpg`, `featured.png` or `featured.webp` becomes the cover, on the post and in lists.

## Callouts

> [!NOTE]
> Useful context.

> [!TIP]
> Something that helps.

> [!WARNING]
> Something to watch out for.

## Code

```python {hl_lines=[2]}
def greet(name: str) -> str:
    return f"Howdy, {name}!"
```

## Tables

| Feature | Where to set it       |
| ------- | --------------------- |
| Tags    | `tags` in the post    |
| Menu    | `hugo.toml`           |

## Diagrams

```mermaid
flowchart LR
  Write --> Preview --> Push --> Live
```

## Math

```math
E = mc^2
```
