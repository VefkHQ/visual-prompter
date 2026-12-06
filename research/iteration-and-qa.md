---
last_updated: 2026-12-06
evidence_as_of: 2026-11-16
models: "Nano Banana Pro; Nano Banana 2.1; Higgsfield Soul / Cinema Studio"
status: reviewed
---

# Iteration and QA

## One variable per pass

1. **Freeze the setup.** Save the approved prompt, reference set and order, model, resolution and aspect ratio. Nano Banana 2.1 has no seed, so variance comes from sampling. Some Higgsfield models expose a seed and batch of 4.
2. **Make anchors.** Produce 4 anchors and pick one hero. The hero becomes the style reference for the rest of the set.
3. **Change one variable per pass.** Pick one of: lighting, angle, material, color, background, text. Leave everything else identical.
4. **Edit with Google's pattern.** "Using the provided image, change only the [X] to [Y]. Keep everything else exactly the same, preserving the original style, lighting and composition."
5. **Fix logo drift.** "Correct only this observed mismatch: [exact geometry error]. Preserve everything else." Re-attach the logo as Image 1.
6. **Manage multi-turn state.** In API chats, pass thought signatures back. If drift builds up, start a fresh turn from the best image or regenerate from the full prompt.
7. **Check and log.** Overlay the master logo to compare. Log each attempt: prompt, what changed, result (pass or fail), file name. Composite when exactness fails twice.

Notes
- Each edit can shift the frame by a few pixels. Align variants to the hero.
- If a variant has drifted or an edit came back unchanged, regenerate rather than patching.
- Plastic, over-symmetrical or over-saturated results: regenerate, do not retouch.

## Mockup rules

- One main light source with a stated direction; keep the same direction and temperature across a set.
- Lens guide: products 85–100 mm at f/4–f/8; hands 35–50 mm at f/2–f/2.8; spaces 24–35 mm.
- Name the material, not just the object. Add 1–2 chosen imperfections per frame. Use a setting that fits the product's sector, and an object that gives scale.
- Always include a contact shadow. No pure white and no pure black.
- Hands and faceless silhouettes avoid the AI-face look.
- Keep environments desaturated, with color mainly on the brand surface.
- Use real words and numbers, never lorem ipsum or invented metrics.
- Avoid filler words: cinematic, premium, futuristic, stunning, ultra-realistic, 8K, masterpiece.
- Keep one backdrop family and one light direction per set.

## Common mistakes

| Mistake | Fix |
|---|---|
| Key color bleeds onto hands or surroundings | Describe surroundings in neutral colors; do not emphasize the key color; use a gray key if needed |
| Logo or text is wrong | Retry once with the same prompt; on the second failure generate without it and composite |
| Reference composition copied literally | Change its role to style or material, add "ignore its composition", or drop it |
| Plastic, too symmetrical, over-saturated | Regenerate instead of retouching |
| Variant drifted or edit returned unchanged | Regenerate |
| A negative list gives odd results | Rewrite as positive description ("empty street", not "no cars"); keep any prohibition list short and specific |
| Roleless references | Give each image one role and a name |
| Overloaded prompt: flat light, AI sheen | Shorten; name light by source and direction |
| Stacked style jargon | Use fewer, unambiguous terms |
| Small text blurry | Render at 2K or 4K; keep text to a few words; composite longer text |

## Pre-delivery QA checklist

- [ ] The JSON parses (for example with `jq`), uses only schema fields, and has no empty fields.
- [ ] Every reference has a role, a keep/ignore note and a known source; the order matches the upload order.
- [ ] Hex colors come from the brand file. No invented text, metrics or taglines.
- [ ] Logo, UI and long text are not requested from the model; blank surfaces and overlay space are described.
- [ ] One light direction, the lens, a contact shadow and 1–2 imperfections are stated.
- [ ] If the image will be keyed or composited, the plate's corners, angle and color are specified, and a blank "off" variant exists.
- [ ] Brand restrictions and forbidden words were checked.
- [ ] Aspect ratio, resolution and number of variations are stated up front (some interfaces default to 1:1).
- [ ] The logo was compared against the master file.
- [ ] AI use is disclosed where the platform or law expects it (see [models.md](models.md), section D).
