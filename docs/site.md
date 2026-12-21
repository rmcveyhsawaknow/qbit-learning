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

The build generates the industry directory from the same catalog, narration and timings as the player. Each industry has its own SVG icon, opening line, duration and direct link. The page shows six examples first. **All 32 industries** opens the complete list, and search always covers every industry. Without JavaScript, the full directory remains visible.

The browser check covers desktop and phone layouts, the mobile menu, the introduction, every industry icon and link, search and Back, the use cases, command and gift copying, the download, social image, narration, quick check, sensor arm and lab. Run against the published site with the following command in a POSIX shell.

```sh
SITE_URL=https://rmcveyhsawaknow.github.io/qbit-learning/ npm run site:test
```

## Automatic releases

Merging a pull request into `main` publishes the update at the [existing address](https://rmcveyhsawaknow.github.io/qbit-learning/). Follow **Test and release GitHub Pages** in [Actions](https://github.com/rmcveyhsawaknow/qbit-learning/actions/workflows/pages.yml).

1. Pull requests targeting `main` run the unit tests, Chromium suite, type check, production build, offline lesson and site checks. They leave the public site untouched.
2. Each push to `main` repeats those checks. Only a successful run can send the tested files to the release job. An older run skips publishing if `main` has moved on.
3. The release job updates the generated `gh-pages` branch and explicitly requests a Pages build. GitHub skips automatic branch builds for commits pushed with the built-in workflow token.
4. The job compares the public revision, welcome page, lesson entry point, stylesheet, script, social image and offline download with the release files. After the first release, [revision.txt](https://rmcveyhsawaknow.github.io/qbit-learning/revision.txt) shows the published source commit.

Keep **Settings → Pages → Deploy from a branch → gh-pages → /(root)**. The [workflow](../.github/workflows/pages.yml) uses GitHub's built-in token. Only the release job requests write access to repository contents and Pages. No custom secrets are needed. Edit the source on a development branch. Changes made directly to `gh-pages` will be replaced at the next release.

### Retry or recover

If a check fails before publication, the previous site stays live. If publication or public verification fails, inspect the failed step and check the live revision. A pushed release is never rolled back automatically. To retry the latest source, select **Run workflow** in Actions and choose `main`. To undo a bad release, revert the source change through a pull request to `main`.

For a fork, update the canonical URL, share metadata, repository links and public URLs in `browser/site.mjs` and the workflow. Create a dedicated `gh-pages` branch containing only generated files and select its root in Pages settings. Keep `.nojekyll` with the generated files. The welcome page uses ordinary links, including `learn/#t=350&view=guide` and `learn/#t=730&view=lab`. The player handles these fragments locally.

## Artwork and credits

The snow globe is original AI-generated artwork for this page. The film, guide, arm and lab images are captures from the running app. The 1200 × 630 JPEG is a separate browser-rendered composition for social previews. The fonts are Allura, Fraunces and Inter, distributed with their SIL Open Font Licenses under `site/assets/type/`. The interface uses [Lucide](https://lucide.dev/) icons with [their license](../site/assets/lucide-license.txt) and the GitHub mark from [Simple Icons](https://simpleicons.org/). All of these files are served locally with the page.
