# pramis.org

My personal blog. Built with [Hugo](https://gohugo.io/) and [Hugo Theme Bootstrap](https://github.com/razonyang/hugo-theme-bootstrap), hosted on GitHub Pages.

## Setup

You need [Node.js](https://nodejs.org/) 22 or newer (on a Mac: `brew install node`). Hugo is installed for you.

```bash
git clone https://github.com/pramis/pramissubedi.github.io.git
cd pramissubedi.github.io
npm ci
```

## Write a post

1. **Create it.** This makes `content/posts/my-post-title/index.md`, as a draft dated now:

   ```bash
   npm run new "My post title"
   ```

2. **Preview it** at http://localhost:1313. The page reloads as you save:

   ```bash
   npm run dev
   ```

3. **Publish it.** Set `draft: false` at the top of the file, then:

   ```bash
   git add content && git commit -m "Add post: My post title" && git push
   ```

   The site updates a minute or two after the push reaches `main`.

Good to know:

- **Images:** put the file in the post's folder and write `![What it shows](photo.jpg)`. An image named `featured.jpg`, `.png` or `.webp` becomes the cover.
- **Fields:** keep `title` and `date`, and set `draft: false` when ready. `description` is worth filling in: it appears in lists, search engines and link previews.
- **Web address:** built from the date and folder name, e.g. `/2026/12/28/my-post-title/`. Changing either after publishing breaks links, unless you add the old address: `aliases: [/2026/12/28/old-title/]`.
- **Future dates:** a post dated in the future shows in your preview, but only goes live on the first deploy after that date.
- **Formatting:** open `content/posts/formatting-guide/index.md` next to its preview. It covers callouts, code, tables, diagrams and math.

### Docs pages

For reference pages with a side menu, use `npm run new:doc "Page title"`. Set `draft: false` in each page you want to publish. The docs section is off for now. To turn it on, set `draft: false` in `content/docs/_index.md` and uncomment the Docs menu entry in `hugo.toml`.

## Where things are

| Path                             | What it is                                        |
| -------------------------------- | ------------------------------------------------- |
| `content/posts/`                 | Posts, one folder each                            |
| `content/about/index.md`         | About page                                        |
| `hugo.toml`                      | Title, bio, social links, menu, theme options     |
| `archetypes/`                    | Templates for new posts and docs pages            |
| `assets/main/scss/_custom.scss`  | Site styles                                       |
| `_vendor/`                       | The theme. Don't edit: updates overwrite it       |

## Deploy

`.github/workflows/pages.yml` builds pull requests and pushes to `main`. Only builds on `main` deploy, including manual runs.

It needs one repository setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The custom domain is set on the same page.

To check a production build yourself, run `npm run build`. It fails on warnings and unresolved Hugo links such as `relref`. Plain Markdown URLs need a separate link check.

## Customizations

Everything that differs from the stock theme:

| File                                      | Why                                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `assets/main/scss/_variables.scss`        | Green accent, neutral grays and font family                                                                  |
| `assets/main/scss/_custom.scss`           | The site's look: Schibsted Grotesk, single column with dates and contents on the left, plain lists instead of cards |
| `layouts/index.html`                      | Home page: site description, bio, then posts                                                                        |
| `layouts/404.html`                        | Plain "Page not found" page with a link to the archives                                                             |
| `layouts/partials/list-item.html`         | One post in a list: date, title, excerpt, optional thumbnail and home page pin status                                                        |
| `layouts/partials/breadcrumb.html`        | Prints the page title on list pages, in place of breadcrumbs                                                        |
| `layouts/partials/footer/main.html`       | One-line footer with copyright and social links                                                                     |
| `assets/icons/custom.js`                  | Adds the lightbulb icon for `[!TIP]` callouts                                                                       |
| `assets/icons/icons/faXTwitter.js`        | Fixes the theme's malformed X icon                                                                                  |
| `assets/js/rss/index.ts`                  | RSS buttons open the feed instead of a `feed:` link most browsers can't handle                                      |
| `layouts/home.json`                       | Keeps the previous JSON feed at `/feed.json` alongside RSS at `/feed.xml`                                           |
| `layouts/partials/post/content.html`      | Enables ScrollSpy only with a table of contents so footnotes work on short posts                                    |
| `content/archives/_content.gotmpl`        | Creates the yearly archive pages automatically                                                                      |
| `scripts/new.mjs`                         | `npm run new`: turns a title into a folder name and draft                                                           |
| `postcss.config.js`, `purgecss.config.js` | Copied from the theme, because Hugo doesn't vendor the second one                                                   |

To change any theme template, copy it from `_vendor/github.com/razonyang/hugo-theme-bootstrap/layouts/` to the same path under `layouts/` and edit the copy.

### Comments and analytics

Both are off. For comments, [giscus](https://giscus.app) is free and uses GitHub Discussions: set `comment = true` in `hugo.toml` and add the `[params.giscus]` values it gives you (`repo`, `repoId`, `category`, `categoryId`). For analytics, see the [theme docs](https://hbs.razonyang.com/v1/en/docs/).

## Updating the theme

**Hugo is pinned to 0.155.3 on purpose.** Theme v1.13.3 doesn't build on newer versions ([#1149](https://github.com/razonyang/hugo-theme-bootstrap/issues/1149), [#1150](https://github.com/razonyang/hugo-theme-bootstrap/issues/1150)). Update Hugo only together with a theme release that supports it.

This is the only task that also needs [Go](https://go.dev/):

```bash
npx hugo mod get github.com/razonyang/hugo-theme-bootstrap@latest
npx hugo mod vendor     # refreshes _vendor/
npx hugo mod npm pack   # merges the theme's packages into package.json
npm install
npm run build
```

Then compare `purgecss.config.js` with the theme's copy. Edit scripts and the Hugo version in `package.hugo.json`, not only `package.json`: the `npm pack` step regenerates `package.json` from it. The version appears there twice, under `devDependencies` and `allowScripts`.

## License

Code: [MIT](LICENSE.txt). Theme, font and icon licenses: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
