# Contributing

Thanks for helping. Small, focused pull requests are easiest to review.

## Setup

```bash
npm install
npm test
npm run build
```

## Adding a template

1. Create `prompts/<model>/<name>.json`. The `id` must equal `<model>/<name>`.
2. Use `{{lower_snake_case}}` placeholders and declare each one in `variables` with a `description`.
   Give an `example` for required variables so the test suite can render it.
3. Put UI-only choices (aspect ratio, camera body, quality) in `settings`, not in the prompt.
4. Follow the model's rules in [`research/`](research): e.g. Grok Imagine prose is 4–6 positive sentences.
5. Run `npm test`.

Please do **not** submit real brand names, logos, client work or copyrighted reference images. Use neutral
examples such as `Acme`.

## Adding a model

1. Add an entry to `MODELS` in [`src/models.ts`](src/models.ts).
2. Add at least one template under `prompts/<new-model-id>/`.
3. Add a short research note with sources to `research/models.md`.

## Adding research

Research is how templates get better. Open questions are listed as
[`research` issues](https://github.com/VefkHQ/visual-prompter/labels/research).

1. Copy [`research/TEMPLATE.md`](research/TEMPLATE.md) to `research/<topic>.md` (lower-case, hyphens).
2. Fill the header: `last_updated`, `evidence_as_of` (the date you ran the tests), and the exact model
   name and version or API id. Results without a model version can't be compared later.
3. Write one question, the setup, every test prompt exactly as sent, results, a conclusion and sources.
   Compare like with like: same prompt and same seed (if the model has one), changing one thing at a time.
   Judge at least 4 images per prompt.
4. Add one line to [`research/CHANGELOG.md`](research/CHANGELOG.md) and a link in `research/README.md`.
5. If a finding changes an existing file, update it and its `last_updated` date instead of adding a new file.
   Mark superseded findings `status: outdated` rather than deleting them.

Rules:

- Images are optional. Only images you generated yourself, in `research/img/<topic>/`, small (see the template).
- No copyrighted reference images, real brand logos, client work, identifiable people or personal data.
- Cite official docs and changelogs first; mark third-party claims as such.

## Code

- TypeScript, no runtime dependencies. Keep it that way unless there is a strong reason.
- Add or update tests in `tests/` for every behaviour change.

## Pull requests

- One topic per PR. Link the issue (`Closes #12`).
- Describe what changed and how you checked it.

## Releasing

Maintainers publish to npm by pushing a `v*.*.*` tag; see [docs/releasing.md](docs/releasing.md).

By contributing you agree that your contribution is licensed under the MIT license.
