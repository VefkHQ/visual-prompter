---
last_updated: 2026-12-22
evidence_as_of: 2026-10-27
models: "Nano Banana Pro (gemini-3-pro-image); Nano Banana 2.1 (gemini-nano-banana-2.1); Higgsfield Soul 2.0 / Soul Cinema; Higgsfield Cinema Studio 4.0; Grok Imagine Image 2.0; GPT Image 2.5 (gpt-image-2.5-sunburst, gpt-image-2.5-flare)"
status: reviewed
---

# Image models for mockups and brand visuals

As of 2026-10-27. Claims carry a source URL. `[unverified]` means only a third-party or marketing source backs the claim, or sources conflict. Re-check prices and limits before quoting them.

## 0. Names and ids

| Product | API id | Status | Source |
|---|---|---|---|
| Nano Banana 2.1 | `gemini-nano-banana-2.1` | GA 2026-10-06 | https://ai.google.dev/gemini-api/docs/changelog ; https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-2.1 |
| Nano Banana 2 (Gemini 3.1 Flash Image) | `gemini-3.1-flash-image` | Preview 2026-02-26, GA 2026-05-28, deprecated 2026-10-06. Google lists no shutdown date; the-decoder says 2026-10-29 [unverified] | https://ai.google.dev/gemini-api/docs/deprecations ; https://the-decoder.com/googles-new-image-model-nano-banana-2-1-generates-better-images-for-less-money/ |
| Nano Banana 2 Lite | `gemini-3.1-flash-lite-image` | GA 2026-06-30. 1K only, no grounding, weak with multiple references | https://ai.google.dev/gemini-api/docs/changelog |
| Nano Banana Pro (Gemini 3 Pro Image) | `gemini-3-pro-image` | GA 2026-05-28. `-preview` ids shut down 2026-06-25 | https://ai.google.dev/gemini-api/docs/models/gemini-3-pro-image ; https://ai.google.dev/gemini-api/docs/deprecations |
| Nano Banana (original) | `gemini-2.5-flash-image` | Legacy, shutdown 2027-03-15 | https://ai.google.dev/gemini-api/docs/deprecations |
| Imagen 4 | n/a | Shut down 2026-08-17; Google points to Nano Banana | https://ai.google.dev/gemini-api/docs/deprecations |
| Grok Imagine Image 2.0 ("Quality Mode") | `grok-imagine-image-2.0` | Launched 2026-08-07 | https://docs.x.ai/docs/models ; https://www.unite.ai/xai-ships-grok-imagine-image-2-0-with-precise-editing-and-a-top-arena-ranking/ |
| Grok Imagine (base) | `grok-imagine-image` | Active | https://docs.x.ai/docs/models |
| Higgsfield Soul 2.0 / Soul Cinema / Soul ID / Soul HEX / Cinema Studio 4.0 | Web product names; no public API ids checked | Cinema Studio 4.0 shipped 2026-08-12; Soul Cinema preview around 2026-03-04 | https://higgsfield.ai/blog/cinema-studio-4-0 ; https://higgsfield.ai/blog/soul-cinema-preview ; https://higgsfield.ai/soul-intro |
| GPT Image 2.5 Flare / Sunburst | `gpt-image-2.5-flare`, `gpt-image-2.5-sunburst` | Released 2026-09-08 | https://developers.openai.com/api/docs/models/gpt-image-2.5-flare |

"Nano Banana 2.1" is a separate model. Google's model page calls it an update to Nano Banana 2; the DeepMind model card says it is "based on Gemini 3.6 Flash". The two sources disagree on the backbone. Sources: https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-2.1 ; https://deepmind.google/models/model-cards/nano-banana-2-1/

## A. Model assessment

### A1. Nano Banana Pro (`gemini-3-pro-image`)

Strengths
- Google's top-fidelity image model. Good at reasoning-heavy composition, small text, infographics, and brand work such as draping logos or patterns onto 3D objects while keeping light and texture. Sources: https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/ ; https://blog.google/innovation-and-ai/products/nano-banana-pro/
- Independent testing found near-perfect text with few typos and accurate logos on bottles. Source: https://minimaxir.com/2025/12/nano-banana-pro/
- Hands-on tests in the-decoder often preferred Pro over 2.1, although 2.1 scored higher on model-card benchmarks. Source: the-decoder link above.

Limits
- Up to 14 reference images. Google's docs say up to 5 are kept with high fidelity; the docs table lists 6 objects, 5 characters and 3 style references; the blog says likeness of up to 5 people is kept. Sources: https://ai.google.dev/gemini-api/docs/generate-content/image-generation ; https://blog.google/innovation-and-ai/products/nano-banana-pro/
- Output 1K, 2K or 4K. Input is text plus images, up to 65,536 tokens. Source: https://ai.google.dev/gemini-api/docs/models/gemini-3-pro-image
- Aspect ratios: 1:1, 3:2, 2:3, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9. Output follows the input image's ratio, or 1:1 with no input. Source: https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
- Google's listed weaknesses: small text and spelling, complex edits, character consistency "may vary". Source: Google Pro prompting-tips link above.
- Every output carries SynthID. In the Gemini app, Free and AI Pro tiers also add a visible sparkle mark; Ultra and AI Studio images have none. Source: https://blog.google/innovation-and-ai/products/nano-banana-pro/
- No transparent-background output; the model may draw a fake checkerboard instead.

Cost and speed
- $0.134 per image at 1K or 2K, $0.24 at 4K. Batch: $0.067 and $0.12. No free API tier. Source: https://ai.google.dev/gemini-api/docs/pricing
- Slower than the Flash models because it thinks by default. Higgsfield's marketing suggests exploring with 2.1 and finishing hero shots with Pro [marketing]. Source: https://higgsfield.ai/nano-banana-2-1-intro

Text
- Put exact text in quotes and name the font. Source: https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
- Short strings of about 1–4 words are the most reliable [third-party]. Source: https://morphed.app/blog/nano-banana-prompts-for-logos

### A2. Nano Banana 2.1 (`gemini-nano-banana-2.1`)

Strengths
- On Google's model card it leads Pro on preference, infographics, multiple characters, mask editing and product consistency (vendor benchmarks). Source: the-decoder link above.
- Roughly a quarter of Pro's price at 1K. Supports web and image-search grounding.
- Tiling at extreme ratios (1:4, 4:1, 1:8, 8:1) was fixed. Source: https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-2.1

Limits
- Up to 14 references: 4 characters and 10 objects.
- Output 1K, 2K or 4K; default 1K. Inputs: text, image, video or PDF.
- Thinking levels: minimal, medium (default), high.
- 131,072 input tokens, 32,768 output tokens.
- No seed, temperature, topP or topK, so results cannot be locked with a seed.
- Source for the above: the Google model page linked above.
- Model-card limitations: small text is blurry at 1K, character consistency is imperfect, left/right get confused, ink persists in masked edits, 3D reasoning is limited. Source: https://deepmind.google/models/model-cards/nano-banana-2-1/

Cost
- $0.0336 at 1K, $0.0504 at 2K, $0.113 at 4K. Batch is half price. Source: https://ai.google.dev/gemini-api/docs/pricing
- The-decoder quotes $0.0756 at 4K, which conflicts with Google; use the official price.

Text
- Render final text at 2K or 4K. Source: model card above.

### A3. Nano Banana 2 and 2 Lite

- Nano Banana 2 is deprecated; migrate to 2.1. Source: https://ai.google.dev/gemini-api/docs/deprecations
- It added 1:4, 4:1, 1:8, 8:1 ratios and a 512px tier. Price: $0.045 at 0.5K, $0.067 at 1K, $0.101 at 2K, $0.151 at 4K. Sources: Google Cloud guide above; https://ai.google.dev/gemini-api/docs/pricing
- 2 Lite is 1K only, has no grounding and is weak with multiple references. Fine for throwaway backgrounds, not for logo work. Source: https://ai.google.dev/gemini-api/docs/changelog

### A4. Nano Banana prompting: official guidance

Formulas
- Text to image: [Subject] + [Action] + [Location/context] + [Composition] + [Style]. Source: https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
- With references: [Reference images] + [Relationship instruction] + [New scenario]. Same source.
- Google's advice: describe the scene, don't just list keywords. Source: https://ai.google.dev/gemini-api/docs/generate-content/image-generation

Practices (sources: the two links above)
- Be hyper-specific; give context and intent.
- Give step-by-step instructions.
- Use semantic negatives: positive phrasing such as "empty street" instead of "no cars".
- Control the camera.
- Iterate.
- Generate the text first, then the image.

Roles and keep-unchanged
- Name each image's role, for example "Use Image A for...". Source: https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/
- Give each character or object a distinct name. Source: https://deepmind.google/models/gemini-image/prompt-guide/
- State explicitly what must stay the same. Source: Google Cloud guide above.

Official edit pattern (paraphrased): "Using the provided image, change only the [element] to [new]. Keep everything else exactly the same, preserving the original style, lighting and composition." Source: https://ai.google.dev/gemini-api/docs/generate-content/image-generation

Official logo-on-garment example, in short: add the logo from the second image onto the t-shirt so it looks naturally printed on the fabric and follows the folds. Same source.

Multi-turn (Vertex AI): pass thought signatures back each turn, and open the prompt with "create an image of". Source: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-best-practices

### A5. JSON vs prose

See [json-vs-prose.md](json-vs-prose.md). Short version: use JSON as a planning and templating layer, send a structured brief (JSON or the JSON flattened to labeled prose), and do not expect better single-image quality from JSON alone.

### A6. Logo-exact mockup tactics

See [references-and-logos.md](references-and-logos.md).

### A7. Higgsfield (platform, Soul family, Cinema Studio)

Hosted image models (source: https://higgsfield.ai/creator-hub/changelog)
- Nano Banana 2.1 (added 2026-10-06), Nano Banana Pro, Nano Banana 2 Lite.
- GPT Image 2.0 and 2.5 Flare/Sunburst.
- Seedream 5.0 Pro and 5.0 Flash.
- FLUX 3 Image [thinly sourced].
- Ideogram 4.5 and Ideogram Vector 1.0 (SVG output).
- Recraft V4.1, with vector output and a palette of up to 10 colors.

Other tools (same source): Ads Studio; Layers (decompose an image, edit text, remove background); Photoshop and Figma plugins with Mockup Studio scenes for devices, packaging, apparel and branding (https://www.figma.com/community/plugin/1641150071720162509/).

Soul 2.0 (sources: https://higgsfield.ai/soul-intro ; https://higgsfield.ai/blog/ai-fashion-photo-generator, 2026-07-08)
- Fashion-aware photo model with 20+ presets (one third party counts 33 [unverified]).
- Soul ID: train on 20 or more photos from several angles; about 3 minutes.
- Soul HEX: brand-color palettes, plus Color Transfer.
- Moodboard: 20 or more photos, no faces.
- 1.5k for iteration, 2k for finals.
- Ratios: 9:16, 3:4, 2:3, 1:1, 4:3, 16:9, 3:2.

Higgsfield's stated workflow (same blog)
1. Make 4 anchor images.
2. Produce the hero at 2k.
3. Make variations at 1.5k, changing one element per pass.
4. Apply Color Transfer.
5. Run quality control.

Its rule of thumb: use text to direct the image, use references to lock what should not drift. Named failure modes: overloaded prompts give flat light and an "AI sheen"; ambiguous style terms such as "Y2K" or "editorial lighting" misfire.

Soul Cinema (source: https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-soul-cinema)
- No presets or Moodboards; the cinematic look is built in.
- Soul ID and Soul HEX are supported; Soul IDs trained on other Soul models carry over (run an update if prompted).
- Batch size up to 4.
- Adding a reference image disables the prompt field.
- Best for close-up cinematic portraits, editorial images and video keyframes.

Third-party notes on Soul Cinema (https://nomiaqm.com/en/models/soul-cinema): ratios 9:16, 16:9, 4:3, 3:4, 1:1, 2:3, 3:2; batch 1 or 4; enhance toggle and seed; "don't stack cinematography jargon"; name the light source. Cost is about 10 credits per Soul Cinema image against about 2 for Soul 2.0 [third-party] (https://kolbo.ai/blog/higgsfield-soul-2-cinema-launch).

Cinema Studio 4.0 (source: https://higgsfield.ai/blog/cinema-studio-4-0, 2026-08-12)
- Camera bodies: Auto, Modern, 35mm Film, 8mm Film, DV Camcorder (flat color, tape compression).
- Lenses: Auto, Clean Sharp (maximum resolution, minimum aberration), Anamorphic, Vintage Anamorphic, Warm Vintage, Halation Vintage.
- Apertures: f/1.4, f/4, f/11.
- Up to 50 references, @character tagging, Emotion Wheel, color presets. Video up to 1080p.
- Guidance: set the Film Setup, then camera, then color and light; the prompt then only describes the scene.
- Naming a specific camera and lens "lands more precisely" (https://higgsfield.ai/blog/how-we-built-cinema-studio).

Tested house rules for Soul (these override Higgsfield's general guidance)
- A setup that worked: Soul Cinema, DV Camcorder + Clean Sharp, 3:4, 2k, enhance off, batch 4.
- With a Soul ID, do not describe body or hair. This conflicts with Higgsfield's character guide, which puts hair and clothing in the prompt (https://higgsfield.ai/blog/keep-ai-character-consistent).
- Avoid film-look words (consistent with "don't stack jargon").
- Soft directional light works; direct on-camera flash breaks the character.

Logo fidelity on Higgsfield
- Soul models are built for people and fashion, not logo reproduction.
- Higgsfield's product-photo guide: use a clean product photo, a saved product slot and several angles, and check every output's logo and text. Source: https://higgsfield.ai/blog/how-to-make-ai-product-photos-without-a-studio
- For a logo on clothing, generate the model shot in Soul, then add the logo with a Nano Banana edit or composite it (inference from the sources above).

Source conflict on Soul versions: a Rundown review says characters do not transfer between Soul versions (https://www.therundown.ai/tools/higgsfield-soul); Higgsfield's help center says they do. Follow the help center.

### A8. Grok Imagine Image 2.0 (`grok-imagine-image-2.0`)

Capabilities (source: https://www.unite.ai/xai-ships-grok-imagine-image-2-0-with-precise-editing-and-a-top-arena-ranking/)
- "Quality Mode" launched 2026-08-07.
- Region editing, segmentation, transparent-background export, multi-reference input up to 5 images.
- Smart resize across 9 ratios between 1:2 and 2:1.
- Sharper small text and typography; templates for product shots and posters.
- xAI says it ranks #2 behind gpt-image-2 on Arena.

API
- $0.04 per image (`grok-imagine-image-2.0`), $0.02 (`grok-imagine-image`). Source: https://docs.x.ai/docs/models
- Up to 10 images per request, up to 5 source images for editing. Source: https://docs.x.ai/docs/guides/image-generation

OpenRouter listing [third-party] (https://openrouter.ai/x-ai/grok-imagine-image-2.0): 1K and 2K output, quality low or medium, 3 references (conflicts with xAI's 5), ratios including 9:19.5 and 20:9.

Prompting rules and their status
- Model and mode (2.0, Quality Mode): confirmed.
- 4–6 sentences, about 50–110 words [unverified]. xAI has no official prompt guide; a community guide suggests 30–80 words (https://picsart.com/blog/grok-imagine-prompts/). Use 50–110 for complex scenes and trim toward 60–80 when adherence drops.
- Order: subject, details, art direction, light, color, composition [unverified]. Matches the subject-first logic in Google's formula.
- Positive phrasing only; the community guide says negatives are ignored.
- Quoted text of 1–6 words [unverified for Grok]. Set longer headlines in a design tool.
- JSON has no proven benefit; plan in JSON, flatten to prose.
- For logo work, use edit mode with the logo as a source image and region-edit only the logo area (inference from the unite.ai and xAI links).

Weaknesses: no published reference-fidelity specs, no official prompting guide, logo fidelity less documented than Nano Banana Pro [unverified].

### A9. Other models (when they win)

- GPT Image 2.5 Sunburst / Flare: typography-dense posters and precise local edits. Sunburst is the default for edits; Flare is the fast variant. Details in A10. Sources: https://developers.openai.com/api/docs/models/gpt-image-2.5-flare ; unite.ai link above.
- Ideogram 4.5 / Ideogram Vector: poster typography, text replacement, transparent PNG and SVG; 4.5 takes style from 4 references. Sources: https://en.wikipedia.org/wiki/Ideogram_(text-to-image_model) ; Higgsfield changelog.
- Recraft V4.1 Vector: vector patterns and icon sets in locked brand colors via `rgb_colors`. Source: https://openrouter.ai/recraft/recraft-v4.1-vector
- FLUX.2 (FLUX 3 [unverified]): HEX color matching across up to 10 references. Source: https://www.together.ai/blog/flux-2-multi-reference-image-generation-now-available-on-together-ai
- Seedream 5.0 Pro: multilingual text (CJK) and 10–14 references; weaker English text; output capped at 2K. Source: https://www.heyuan110.com/posts/ai/2026-07-09-seedream-5-pro/
- Midjourney V8.1: abstract and mood backgrounds; weak on logo fidelity; Omni Reference still runs on V7. Source: https://docs.midjourney.com/docs/models

### A10. GPT Image 2.5 (`gpt-image-2.5-sunburst`, `gpt-image-2.5-flare`)

Checked 2026-12-22 against OpenAI's developer docs (no image generation was run for this note). Image guide: https://developers.openai.com/api/docs/guides/image-generation ; prompting guide: https://developers.openai.com/api/docs/guides/image-prompting ; model pages: https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst and https://developers.openai.com/api/docs/models/gpt-image-2.5-flare

Sizes (image guide, "Size and quality options")
- Recommended: `1024x1024`, `1536x1024`, `1024x1536`. `size` also accepts `auto`.
- Custom `WIDTHxHEIGHT` (example `1536x864`): both edges multiples of 16, aspect ratio between 1:3 and 3:1, no edge above 3840 px, total pixels between 655,360 and 8,294,400. For GPT-Image-2.5, anything above `2560x1440` is called experimental.
- The template's `1024x1536` is one of the recommended sizes.

Quality
- `low`, `medium`, `high`, `xhigh`, `max`, `auto`; both models default to `auto`. Earlier GPT Image models stop at `high`. Source: image guide, same section; model pages list the same levels.
- Prompting guide: "Compare medium or high quality for small text, dense information, or multiple fonts." The template's `high` is within that advice; `xhigh`/`max` are untested here.

Reference images
- Not published. Neither the model pages nor the guides state a maximum number of input images; the guide only shows a four-image example. Some third-party search snippets claim 16 [third-party, unverified, pages not read]; the only 16 in the official guide is a pixel limit for markup edits (16,777,216 pixels), not an image count. This matches leaving `maxReferences` unset in `src/models.ts`.
- Other documented edit facts: masks apply to the first image; with markup, the first image is edited and later images serve as references.

Sunburst vs Flare
- Sunburst: "base model, optimized for quality, with higher image quality than GPT-Image-2"; the model page calls it "our most capable model" for "workflows where editing precision matters most".
- Flare: "small model, optimized for speed, with image quality comparable to GPT-Image-2"; the model page calls it "our fastest model" for everyday generation.
- Same token prices on both pages (image output $30 per 1M tokens, $15 batch), same quality levels and endpoints (`/v1/images/generations`, `/v1/images/edits`). OpenAI gives no per-image price and no measured speed gap, and says results depend on your workload. Source: prompting guide, GPT-Image-2.5 overview; model pages.

Text
- Prompting guide: put required wording in quotes, describe its position and typography, spell unusual words letter by letter if needed, ask for no extra text, then check spelling and legibility. The template follows this.
- Image guide, Limitations: "Although significantly improved, the model can still struggle with precise text placement and clarity." No accuracy figure is published.

Other
- Transparent backgrounds: `background: "transparent"` with `png` or `webp` output.
- Snapshots are dated 2026-09-08 (`gpt-image-2.5-sunburst-2026-09-08`, `gpt-image-2.5-flare-2026-09-08`). The model pages do not label this as a release date, so the "Released 2026-09-08" entry in section 0 rests on the snapshot date only [unverified].
- GPT-Image-2.6 now exists. The current prompting guide is written for 2.6 (adds `complexity`, markup edits, SVG/GIF output) and says to test the matching 2.6 model when migrating from 2.5. The `complexity` parameter is documented for 2.6; this note does not claim it for 2.5.
- Organization verification may be required for the API: https://help.openai.com/en/articles/10910291-api-organization-verification

Not found in official sources: a text-accuracy benchmark, a reference image cap, a speed multiplier between Flare and Sunburst, a per-image price, any 2.5 launch announcement or system card.

## B. Routing: slot to model

"Composite" means placing the real vector logo or UI in Figma or Photoshop afterwards.

| Slot | Best | Second | Why |
|---|---|---|---|
| Cover hero (logo on brand accent) | Composite real logo over a Nano Banana Pro background | Nano Banana 2.1 at 2K | The logo must be pixel-exact; Pro gives the best light and depth. |
| Abstract gradient / glow / grain background | Nano Banana 2.1 | Midjourney V8.1 or Grok 2.0 | No logo involved; cost and taste matter. |
| Logo embossed / debossed / printed macro | Nano Banana Pro + logo ref + logo-lock | Nano Banana 2.1 at 2K–4K | Google cites draping logos onto 3D objects as a Pro strength. |
| Stationery flat-lay | Nano Banana Pro | GPT Image 2.5 Sunburst | Several objects, small text, logos on each item. |
| Packaging | Nano Banana Pro | GPT Image 2.5 Sunburst | Accurate bottle logos, curved surfaces, dense labels. |
| Signage / architecture | Nano Banana Pro | Nano Banana 2.1 | Perspective plus material; 2.1's card notes limited 3D reasoning. |
| OOH billboard in a city | Nano Banana Pro (blank board, then composite the artwork) | GPT Image 2.5 | Perspective-correct placement; the poster should be your own file. |
| Device / UI screen | Composite real UI into a device scene (2.1 or Mockup Studio) | Nano Banana Pro edit ("place Image 2 on the screen") | Generated UI text is unreliable. |
| Apparel flat-lay | Nano Banana 2.1 + logo ref | Nano Banana Pro | Google's example covers logos following fabric folds; 2.1 is cheap. |
| Apparel on a model (editorial) | Soul 2.0 / Soul Cinema with Soul ID, then add the logo via a Nano Banana edit or composite | Nano Banana Pro with person + logo refs | Soul gives fashion realism and identity lock but no logo control. |
| Vehicle / fleet | Nano Banana Pro | Nano Banana 2.1 | Livery wraps curved panels; needs 3D reasoning. |
| Merch (mugs, totes, caps, stickers) | Nano Banana 2.1, batch pricing | Nano Banana Pro for the hero item | Many simple items cheaply. |
| Event / environment | Nano Banana Pro | Grok Imagine 2.0 or Cinema Studio for atmosphere | Complex scene with several branded surfaces. |
| Pattern / texture | Recraft V4.1 Vector or Ideogram Vector | Nano Banana 2.1 (1:1 tile) | Vector output and palette lock keep colors exact. |

Cross-slot rules
- Render final text and logo slots at 2K or higher; 2.1 blurs small text at 1K. Source: model card above.
- Check every logo against the master file before approving. Source: https://higgsfield.ai/blog/how-to-make-ai-product-photos-without-a-studio

## C. Prompt schema and templates

### C1. Nano Banana JSON schema (planning layer)

Send as-is or flattened to prose.

```json
{
  "task": "generate | edit",
  "references": [
    {"id": "Image 1", "role": "logo artwork authority", "lock": "exact"},
    {"id": "Image 2", "role": "product/material reference", "lock": "shape+material"},
    {"id": "Image 3", "role": "style/lighting mood", "lock": "loose"}
  ],
  "brand": {"name": "{BRAND}", "hex_primary": "{HEX_PRIMARY}", "hex_secondary": "{HEX_SECONDARY}"},
  "logo_lock": "<see C2>",
  "subject": "what the hero object is",
  "scene": "{SCENE}",
  "material": "{MATERIAL}",
  "placement": "where and how the logo sits (printed / embossed / debossed / foil / engraved), size relative to object",
  "camera": {"shot": "macro | close-up | medium | wide", "angle": "eye-level | 3/4 top-down | flat-lay 90°", "lens": "e.g. 100mm macro, shallow depth of field"},
  "lighting": "named source + direction + quality (e.g. soft window light from upper left)",
  "color_grade": "dominant {HEX_PRIMARY}, accent {HEX_SECONDARY}, neutral surroundings",
  "composition": "negative space side for slide copy, rule-of-thirds, etc.",
  "text": [{"quoted": "\"EXACT WORDS\"", "font": "named typeface or style", "placement": "where"}],
  "aspect_ratio": "{ASPECT}",
  "resolution": "2K | 4K",
  "keep_unchanged": ["logo geometry", "product silhouette"],
  "output": "one photorealistic image, no added text beyond text[]"
}
```

How it maps to Google's guidance
- Field order follows the formula: subject, context, composition, style (Google Cloud guide).
- `references[].role` follows "Use Image A for..." (Google Pro prompting tips).
- `keep_unchanged` follows "be explicit about what to keep exactly the same" (Google Cloud guide).

Flattening to prose (recommended). Use labeled paragraphs in this order:
1. REFERENCE ROLES
2. TASK, starting with a verb such as "Create an image of..."
3. SUBJECT and SCENE
4. LOGO LOCK
5. CAMERA, LIGHT and COLOR
6. TEXT
7. KEEP UNCHANGED

Phrase every constraint positively.

### C2. Logo-lock clause (all models)

> Image 1 is the {BRAND} logo and is the sole authority for the artwork. Reproduce it exactly as supplied: same silhouette, letterforms, openings, spacing, proportions and color {HEX_PRIMARY}. Do not redraw, reinterpret, add or remove letters. Apply it only onto the {MATERIAL} surface as if [printed / embossed / debossed / foil-stamped], following that surface's perspective, curvature, texture and lighting, with no square tile, sticker, badge, plaque or separate floating logo.

Wording adapted from https://app.therundown.ai/guides/nano-banana-2-1-tutorial ; the fabric-fold behavior follows Google's own example (image-generation docs). Supply a transparent, high-resolution logo already in the target color. If it must be pixel-exact, composite afterwards. More in [references-and-logos.md](references-and-logos.md).

### C3. Higgsfield Soul / Soul Cinema (with Soul ID)

UI settings, not prompt text: Soul Cinema, Soul ID = {character}, Soul HEX = {HEX_PRIMARY}/{HEX_SECONDARY}, {ASPECT} (3:4 tested), 2k, enhance off, batch 4.

> {Soul ID character} stands in {SCENE}, wearing a {garment color} {garment type} with the {BRAND} mark on the chest. [Pose and action in one clause.] [Expression cue in brackets, e.g. (calm, quietly confident).] Soft directional light from a large window to the left, gentle falloff into the background. Palette built around {HEX_PRIMARY} with {HEX_SECONDARY} accents in the environment. Framed as a {shot size} at eye level, subject on the left third, clean space on the right.

Rules
- No body or hair descriptors with a Soul ID.
- No film-stock or film-look words.
- No on-camera flash.
- Name light by source and direction (https://nomiaqm.com/en/models/soul-cinema).
- Aesthetic direction first, emotion cue in brackets (https://higgsfield.ai/blog/ai-fashion-photo-generator).
- Keep it short; overloaded prompts give an AI sheen and flat light.
- Do not attach a reference in Soul Cinema; it disables the prompt field.
- The logo on the garment is unreliable. Re-apply it with a Nano Banana edit (C2 plus "printed on the fabric, following the folds") or composite it.

### C4. Higgsfield Cinema Studio

UI settings: camera body DV Camcorder or Modern; lens Clean Sharp; aperture f/4 for products or f/1.4 for portraits; color preset; {ASPECT}; @character if needed (https://higgsfield.ai/blog/cinema-studio-4-0).

> {SCENE}: a {BRAND} [object/space] made of {MATERIAL} in the foreground, [one action or moment]. Soft directional light from [source/direction], practical lights glowing in {HEX_SECONDARY}. Dominant color {HEX_PRIMARY} on the hero surface, neutral surroundings. Wide establishing frame, subject centered low, generous headroom.

Rules
- Once Film Setup, camera, color and light are set in the UI, the prompt only describes the scene. Do not repeat camera or lens.
- No film-look words.
- For posters or screens inside the scene, keep the surface a flat key color and composite the artwork afterwards.

### C5. Grok Imagine 2.0 (4–6 sentences, about 50–110 words)

> [Subject] A {BRAND} {object} made of {MATERIAL} rests on {surface} in {SCENE}. [Details] The {BRAND} logo from the reference image appears exactly as supplied, [printed/embossed] directly into the {MATERIAL}, following its curvature, with the words "{1–6 WORDS}" set in a clean geometric sans below it. [Art direction] Premium editorial product photography, restrained and minimal. [Light] Soft directional light from the upper left with a gentle gradient shadow. [Color] Dominant {HEX_PRIMARY} with {HEX_SECONDARY} accents against warm neutral tones. [Composition] {ASPECT} frame, object on the right third, open space on the left.

- Order: subject, details, art direction, light, color, composition. Phrase everything positively.
- Plan in the C1 JSON, then flatten.
- For logo work, attach the logo as a source image (up to 5 allowed) and region-edit the logo area if it drifts. Sources: https://docs.x.ai/docs/guides/image-generation ; unite.ai link above.

### C6. Edit and iteration protocol

See [iteration-and-qa.md](iteration-and-qa.md).

## D. Disclosure and commercial terms

Behance
- AI-generated work is allowed; creators are "encouraged" to tag the tools used, and Behance supports Content Credentials. From search snippets only (direct fetch returned 403). Source: https://help.behance.net/hc/en-us/articles/13850092907931-Behance-and-Adobe-Firefly-FAQ
- Practical norm: list tools in the Tools field and add a credit line such as "Mockups generated with {MODEL}; identity designed by {STUDIO}."

Contra
- Terms updated 2026-04-09 have no explicit AI-disclosure clause. Content must be "accurate, substantiated"; fraudulent or misleading content is banned; users are responsible for the IP in AI-generated content. Source: https://contra.com/terms
- Implication: do not present AI mockups as real produced or photographed work; label them "concept mockup".
- Research on freelancers found clients prefer proactive disclosure. Source: https://arxiv.org/abs/2603.07459

EU AI Act Article 50
- Transparency obligations apply from 2026-08-02; a Code of Practice on AI-generated content was published 2026-06-10.
- Deployers must label deepfakes. Brand mockups are not deepfakes, but realistic generated people are worth labeling.
- Source: https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content

Commercial-use terms

| Platform | Ownership / commercial use | Watermarks and training | Source |
|---|---|---|---|
| Google Gemini API (Nano Banana) | Google does not claim ownership; it may generate similar content for others; the user is responsible for use; Prohibited Use Policy applies. | SynthID on all outputs. Unpaid tier: content may be used to improve Google products and reviewed by humans. Paid tier: not used for training; logged briefly for abuse checks. Terms updated 2026-04-28. | https://ai.google.dev/gemini-api/terms ; https://policies.google.com/terms/generative-ai/use-policy |
| Gemini app | Same SynthID. Free and AI Pro tiers add a visible sparkle; Ultra does not. | n/a | https://blog.google/innovation-and-ai/products/nano-banana-pro/ |
| Higgsfield | No ownership claim. Help center says commercial use is unrestricted for all users; Soul FAQ says all images are commercial-use. Krea reports the pricing table marks Free as non-commercial [unverified conflict]. | Free plan watermarked, paid not. Content is used for training unless Enterprise. Outputs may not be used to train models. | https://higgsfield.ai/creator-hub/help-center/account-and-privacy/who-owns-my-generations-and-can-i-use-them-commercially ; https://higgsfield.ai/soul-intro |
| xAI Grok Imagine | Users own inputs and outputs. Consumer FAQ (search snippet only; fetch returned 403) allows commercial use and asks for Grok attribution per brand guidelines [partially unverified]. API falls under Enterprise terms [not retrieved]. | n/a | https://x.ai/legal/terms-of-service |

Practical rule: use paid tiers for client work. That removes the Higgsfield watermark, keeps Google from training on your inputs, and keeps confidential assets out of the unpaid Gemini tier, which Google says not to use for confidential data (https://ai.google.dev/gemini-api/terms).

## Open items ([unverified] or in conflict)

1. Nano Banana 2 shutdown date: the-decoder says 2026-10-29; Google lists none.
2. Nano Banana 2.1 backbone: Google docs say update to Gemini 3.1 Flash Image; the DeepMind card says Gemini 3.6 Flash.
3. Nano Banana 2.1 4K price: the-decoder $0.0756 vs Google $0.113.
4. Nano Banana Pro reference breakdown: "5 high-fidelity" in one place, 6 objects + 5 characters + 3 style in another.
5. Grok 2.0 reference count: 5 per xAI and unite.ai, 3 per OpenRouter.
6. Grok prompt length (50–110 words) and slot order: house rules, no official guide.
7. Grok's 1–6 quoted words: consistent with "sharper small text", not measured.
8. Grok commercial use and attribution: consumer FAQ snippet only.
9. Higgsfield Free-plan commercial use: Krea vs help center.
10. Soul ID transfer across Soul versions: Rundown vs help center (help center wins).
11. Soul preset count (20+ vs 33) and Soul Cinema credit cost: third-party only.
12. FLUX 3 Image specs: thinly sourced.
13. Behance FAQ wording: search snippet only.
14. GPT Image 2.5 reference image cap: not published by OpenAI; third-party "16" unconfirmed. Text accuracy and Sunburst vs Flare speed gap: no official numbers.
