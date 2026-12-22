# Releasing visual-prompter

Releases are published by `.github/workflows/release.yml` through npm
**trusted publishing** (GitHub OIDC). No npm token is stored in the repository,
and npm attaches a provenance statement that links each version to the workflow
run and commit that built it.

A pushed `v*.*.*` tag runs typecheck, tests, `validate` and `npm publish --dry-run`,
then the publish job waits for approval of the `npm` environment. The workflow
refuses to publish if the tag is not `v` plus the `package.json` version, or if
the tagged commit is not on `main`.

## One-time setup (maintainer)

1. On GitHub, create an environment named `npm` (Settings, Environments) with the
   maintainer as required reviewer, and restrict deployments to `v*.*.*` tags.
2. On npmjs.com, in the settings of the `visual-prompter` package, under
   "Trusted Publisher", choose GitHub Actions and enter exactly (case-sensitive):

   | Field | Value |
   | --- | --- |
   | Organization or user | `VefkHQ` |
   | Repository | `visual-prompter` |
   | Workflow filename | `release.yml` |
   | Environment name | `npm` |

   npm only lets you configure a trusted publisher on a package that already exists, so the very
   first version (`0.1.0`) has to be published once by hand, or with a short-lived
   token, before this step. If a token is used, store it as the repository secret
   `NPM_TOKEN`, revoke it after the first publish, and switch to trusted publishing.

## Each release

1. Try the workflow without publishing: Actions, "Release", "Run workflow".
2. In one commit on `main`, set the new version in `package.json` and `package-lock.json`.
3. Tag that commit and push the tag: `git tag v0.1.1 && git push origin v0.1.1`.
4. Approve the `npm` environment when the run asks for it.
5. Check the result: `npm view visual-prompter@0.1.1 dist.attestations` must not be empty,
   and `npx visual-prompter list` should print the templates.

A pre-release version such as `0.2.0-rc.0` is published under the `next` dist-tag.
