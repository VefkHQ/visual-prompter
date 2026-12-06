# Maintainer routine: sharing new studio research

The maintainers keep private working notes for real projects. This routine moves what is shareable into
`research/` without leaking client or private information. It is run **by hand**, once per working session.
There is no cron job or automatic trigger.

## Steps

1. **Find what's new.** List private notes changed since the last sync date in `research/CHANGELOG.md`
   (for example with `find <notes-folder> -name '*.md' -newermt <last-sync-date>`).
2. **Sort each file.**
   - *Shareable:* general findings about a model, prompt structure, references, lighting, text rendering, QA.
   - *Not shareable:* anything about a specific client or brand, client assets, production logs, account
     details (credits, job or media ids), file paths, personal names, API keys.
   - *Unsure:* ask the owner before going further.
3. **Rewrite, don't copy.** Write the finding into `research/` using [`research/TEMPLATE.md`](../research/TEMPLATE.md),
   in English, with neutral examples (`Acme`). Keep the model version and test date.
4. **Scan before committing.** Search the diff for brand and client names, personal names, e-mail addresses,
   local paths (`/Users/`), and tokens. Nothing may match.
5. **Open a PR** on a branch named `research/<yyyy-mm-dd>-<topic>`, with a `research/CHANGELOG.md` line.
   One PR per sync. Merge after review.
6. **Case studies** (`examples/case-studies/`) only receive brand material with masked names
   (`Ab***`), slogans and locations removed, and no images. They stay © VEFK, all rights reserved.
