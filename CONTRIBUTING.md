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

## Code

- TypeScript, no runtime dependencies. Keep it that way unless there is a strong reason.
- Add or update tests in `tests/` for every behaviour change.

## Pull requests

- One topic per PR. Link the issue (`Closes #12`).
- Describe what changed and how you checked it.

By contributing you agree that your contribution is licensed under the MIT license.
