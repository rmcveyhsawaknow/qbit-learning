# Holiday welcome page

[Share the gift](https://rmcveyhsawaknow.github.io/qbit-learning/) or [view the social image](https://rmcveyhsawaknow.github.io/qbit-learning/holiday.jpg). The welcome page and the app are static files. GitHub Pages serves the root of the `gh-pages` branch over HTTPS. The development server still opens the lesson directly.

## Build and check

Use Node 24 with npm and a Chromium installation as described in the [README](../README.md).

```sh
npm ci
npm run site:build
npm run site:test
```

The build type-checks the project, embeds the lesson and audio in one offline HTML file, copies the welcome page from `site/` and runs Vite with relative URLs for the app under `learn/`. Only `.cache/pages/qbit-learning/` is published. To browse the result locally, run the following and visit [the welcome page](http://127.0.0.1:4494/qbit-learning/).

```sh
npm run preview -- --outDir .cache/pages --host 127.0.0.1 --port 4494 --strictPort
```

The browser check covers desktop and phone layouts, the mobile menu, command and gift copying, the download, social image, narration, quick check, sensor arm and lab. Run against the published site with the following command in a POSIX shell.

```sh
SITE_URL=https://rmcveyhsawaknow.github.io/qbit-learning/ npm run site:test
```

## Publish an update

The source and built site have separate histories. Use a dedicated clean checkout of the Pages branch. Review the generated file list before pushing. Never merge that branch into the application source. A maintainer can run these commands after building and testing above.

```sh
(
  set -e
  test -s .cache/pages/qbit-learning/learn/index.html
  git fetch origin gh-pages
  git worktree add --detach ../qbit-pages FETCH_HEAD
  git -C ../qbit-pages rm -qr -- .
  cp -R .cache/pages/qbit-learning/. ../qbit-pages/
  git -C ../qbit-pages add --all
  git -C ../qbit-pages diff --cached --stat
)
```

Once you have checked the staged changes in the new worktree, publish them.

```sh
git -C ../qbit-pages commit -m "Update the public lesson and welcome page" &&
  git -C ../qbit-pages push origin HEAD:gh-pages &&
  git worktree remove ../qbit-pages
```

For a fork, change the canonical URL, share metadata, repository links and the URL tested in `browser/site.mjs`. Select the publishing branch and its root under **Settings → Pages**. Keep `.nojekyll` with the generated files. The welcome page uses ordinary links, including `learn/#t=350&view=guide` and `learn/#t=730&view=lab`. The player handles these fragments locally.

## Artwork and credits

The snow globe is original AI-generated artwork for this page. The film, guide, arm and lab images are captures from the running app. The 1200 × 630 JPEG is a separate browser-rendered composition for social previews. The fonts are Allura, Fraunces and Inter, distributed with their SIL Open Font Licenses under `site/assets/type/`. The interface uses [Lucide](https://lucide.dev/) icons with [their license](../site/assets/lucide-license.txt) and the GitHub mark from [Simple Icons](https://simpleicons.org/). All of these files are served locally with the page.
