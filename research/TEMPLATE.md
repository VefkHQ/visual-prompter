---
last_updated: YYYY-MM-DD
evidence_as_of: YYYY-MM-DD        # date you ran the tests
models: "Model name + exact version / API id, e.g. Nano Banana Pro (gemini-3-pro-image)"
platform: "Where you ran it: API, Higgsfield web, Grok app, …"
status: draft                     # draft | reviewed | outdated
issue: "#NN"                      # the research issue this answers, if any
---

# Title: the question in one line

## Question

What exactly are you testing? One question per file.

## Setup

- Model and version, platform, date
- Settings: aspect ratio, resolution, seed (if the model has one), batch size, any UI toggles
- What stays fixed between runs, and the one thing you change

## Test prompts

Paste every prompt you used, exactly. Use neutral subjects (`Acme`, generic objects).
No real brands, client work or people's names.

```text
Prompt A …
```

```text
Prompt B …
```

## Results

| Run | Prompt | Change | Result (pass / partial / fail) | Notes |
|---|---|---|---|---|
| 1 | A | baseline | | |
| 2 | B | … | | |

Describe what you saw. Say how many images per prompt you judged.

## Conclusion

- What to do differently in prompts (be concrete)
- Which templates in `prompts/` should change, if any
- How sure you are and what would change your mind

## Sources

- Official docs and changelogs first, with URLs and the date you read them
- Third-party guides marked as such

## Images (optional)

Only images you generated yourself, under `research/img/<this-file-name>/`, max 1600 px on the long side,
WebP or JPEG, under 500 KB each. No copyrighted references, logos of real brands, or identifiable people.
