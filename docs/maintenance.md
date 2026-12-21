# Maintainer setup

The website and pull requests work independently of this one-time repository setup. Updating the GitHub About section and enforcing reviews require **Administration · write**. The built-in Actions token cannot apply either setting.

## Before activating review protection

Merge the reviewed change containing [CODEOWNERS](../.github/CODEOWNERS) into `main` first. Every file is assigned to `@rmcveyhsawaknow`. GitHub reads that file from the pull request's base branch.

**GitHub prevents authors from approving their own pull requests.** Arrange for someone else to open future pull requests, including those from `develop`, when the owner needs to approve them. A PR created with the owner's connected account is still owner-authored. The proposed rule has no bypass, including for administrators. The owner can edit the rule in Settings if necessary.

## Apply and verify

Use Node 24 and [GitHub CLI](https://cli.github.com/) signed in to GitHub.com as a repository admin. From the updated checkout, run the following command. No npm install is required.

```sh
npm run repo:configure
```

This uses the description and homepage in [package.json](../package.json). It verifies the owner file and creates the [review ruleset](../.github/main-review.json) only if it is missing. The script reads back the settings to check enforcement. It never replaces another ruleset. To update just the GitHub description and website, run `npm run repo:configure -- --about-only`.

The rule applies to `main` only. It requires a pull request, one approval and review by the code owner. New reviewable pushes dismiss stale approvals. Force pushes and deletion are blocked. The Pages publisher can still update `gh-pages`.

Check [Settings → Rules → Rulesets](https://github.com/rmcveyhsawaknow/qbit-learning/settings/rules) for **Main requires owner review** and confirm its status is **Active**. A JSON file in the repository alone has no enforcement effect. To use the GitHub interface instead, import the ruleset JSON there and check the target and bypass list before saving. Set the About description and website from the matching fields in `package.json`.
