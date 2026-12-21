# Maintainer setup

The website and pull requests work independently of this one-time repository setup. Updating the GitHub About section and enforcing reviews require **Administration · write**. The built-in Actions token cannot apply either setting.

## Who can merge into main?

Merge the reviewed change containing [CODEOWNERS](../.github/CODEOWNERS) into `main` first. Every file is assigned to `@rmcveyhsawaknow`. GitHub reads that file from the pull request's base branch.

| Change | Required action |
| --- | --- |
| Owner-authored pull request | `@rmcveyhsawaknow` can merge using the PR bypass. GitHub prevents authors from approving their own work. |
| Contributor pull request | Request review from `@rmcveyhsawaknow`. Other users need the owner's approval to merge. New reviewable commits dismiss stale approvals. |
| Direct push, force push or deletion of `main` | Blocked for everyone, including the owner. |

GitHub checks the identity **performing the merge**. The exception names only user ID `103210543` and uses [pull request bypass mode](https://docs.github.com/en/rest/repos/rules#create-a-repository-ruleset). It grants no exception to any role, team, app or other user. The owner can also bypass a contributor's PR when merging it personally. For a recorded review, approve the contributor's PR normally. Other branch rules still apply. Publishing to `gh-pages` is unaffected.

## Apply and verify

Use Node 24 and [GitHub CLI](https://cli.github.com/) signed in to GitHub.com as a repository admin. From the updated checkout, run the following command. No npm install is required.

```sh
npm run repo:configure
```

The script uses the description and homepage in [package.json](../package.json). It checks the GitHub owner's ID against the sole bypass entry and validates the owner file on `main`. It creates the [review ruleset](../.github/main-review.json) or adds the owner to the earlier version with an empty bypass list. It leaves unrelated rulesets alone, stops on a conflicting configuration and reads back the active rule. Run `npm run repo:configure -- --about-only` to update just the description and website.

Check [Settings → Rules → Rulesets](https://github.com/rmcveyhsawaknow/qbit-learning/settings/rules) for **Main requires owner review** and confirm its status is **Active**. A JSON file in the repository alone has no enforcement effect. To use the GitHub interface instead, import the ruleset JSON there and check that the target is `main` and the only bypass is `@rmcveyhsawaknow` for pull requests before saving. Set the About description and website from the matching fields in `package.json`.
