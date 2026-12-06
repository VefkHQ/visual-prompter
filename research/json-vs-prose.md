---
last_updated: 2026-12-06
evidence_as_of: 2026-11-16
models: "Nano Banana Pro; Nano Banana 2 / 2.1"
status: reviewed
---

# JSON vs prose for Nano Banana

Applies to Nano Banana Pro and Nano Banana 2 / 2.1. Figures below are as reported by the cited sources and were not re-measured here.

## Verdict

JSON is a templating tool, not a quality switch. It helps when you produce many consistent images, change one detail at a time, or want to avoid the model's default look. For a single one-off image it adds little.

- No official Google guide mentions JSON prompting; Google documents natural-language formulas only. Community write-ups also say there is no special JSON mode.
- Chase Jarvis ran a controlled A/B test: JSON and prose versions of the same content gave nearly the same images. His conclusion is that JSON's value is automation and templating.
- fofr (a prompt engineer at Google DeepMind) says every JSON prompt has an equivalent prose version that works as well. Use JSON for long or complex prompts, for changing details while keeping the overall style, for escaping the default look, and for imitating an existing image.
- Max Woolf found that structured Markdown lists and ALL-CAPS "MUST" constraints improved adherence, and that a 2,600-token JSON prompt mostly worked. "Do not include..." lines worked but sometimes caused oddities.
- What matters is level of detail and clear separation of fields, not the syntax.

Practical rule: plan in JSON, then send either the JSON or the same content flattened into labeled prose sections (see [models.md](models.md), C1). A prompt does not need to be valid JSON; prose followed by a JSON block, or the reverse, works.

## What the evidence supports

1. **Prohibitions beat requirements.** An arXiv study (SCHEMA, 850 verified API generations) reported 94% compliance for negative constraints versus 91% for positive ones. Writing "NO blurred edges" outperformed "all edges sharp".
2. **Structure helps batch consistency.** The same study found structured prompts clearly more consistent across a batch than free text, with over 95% first-generation compliance on typography and layout control.
3. **Specific prohibitions work; vague ones do not.** "No product distortion. No inconsistent style between cells. No color treatments diverging from the reference." works. "No bad quality" does not.
4. **Hex codes work.** Nano Banana Pro applies hex values for color gradation and brand palettes.
5. **Both ideas coexist.** Google's "positive framing" advice ("empty street" instead of "no cars") applies to phrases inside a sentence. A separate, specific prohibitions list or negative-prompt block is still effective.

## Google's guidance for field values

Applies to the values you write inside any JSON field (Google Cloud prompting guide).

- Be specific about subject, light and composition.
- Frame positively inside sentences.
- Direct the camera: "low angle", "aerial view", "85mm portrait, f/1.8", "macro lens".
- Narrative formula: [Subject] + [Action] + [Location/context] + [Composition] + [Style].
- With references: [Reference images] + [Relationship instruction] + [New scenario].
- Text in images: put it in quotes, name the font style ("bold, white, sans-serif"), keep it under about 5 words. Multilingual text is supported.
- Lighting: "three-point softbox setup", "chiaroscuro lighting, harsh high contrast", "golden hour backlighting".
- Materials: "navy blue tweed" rather than "suit jacket"; name the surface in mockups ("matte metal card", "frosted glass").
- Edit mode: say what changes and what stays the same.

## Core fields (SCHEMA)

Seven components, from a framework measured on 621 structured prompts for Gemini 3 Pro Image:

| Field | Purpose | Key detail |
|---|---|---|
| Subject | Clear definition of the main element | Material, size, exact color codes, state |
| Style | Global aesthetic anchor | Photo genre, quality level, brand or editorial reference |
| Lighting | Full control of the light environment | Setup, angle of incidence, numeric Kelvin value |
| Background | Environmental context | Place, surface materials, depth of field |
| Composition | Virtual camera direction | Shot type, angle, focal point |
| Mandatory | Critical elements that must exist (3–10 items) | Objectively checkable items only |
| Prohibitions | Prevent failures (3–10 items) | Specific technical defects, not generic ones |

For product and logo fidelity, add a separate Reference section, for example: "Image 1: product identity source. Maintain 100% accuracy in shape, proportions, label design, typography, exact color values and branding elements."

## Community schema anatomy

Sections common to fofr's guide, the Atlabs guide and public GitHub schemas:

- `subject`: demographics or object, face, material, pose. Prefer short lists over long sentences.
- `attire` / `made_out_of`: material and fabric defined separately, which avoids a plastic look and changes light reflection.
- `background`: color, texture, depth. Put objects here so they do not end up in the subject's hands.
- `photography` / `technical`: camera model, lens (mm), aperture (f/), ISO, film stock (a named stock can add a cinematic halation effect).
- `lighting`: type, source, direction, detail ("catchlights", "soft shadow under chin").
- `color_restriction` / `palette`: restricting the palette prevents rainbow-style color spill and is key to brand consistency.
- `composition`: framing (close-up, wide), angle (low, high, dutch), focal point.
- `text_rendering`: exact text in quotes, placement, font style, color.
- `constraints`: `must_keep` and `avoid` lists.
- `negative_prompt`: an array of specific defects.

## Workflow tactics

**Image to JSON (fastest start).** Give an image you like to a Gemini model and ask for a JSON prompt. fofr's system prompt, in summary: act as a prompt engineer for Nano Banana Pro; turn the description into an extremely detailed JSON prompt; add fields for subject-specific details; delete irrelevant fields entirely (no "N/A"); always include `constraints` (`must_keep` plus `avoid`) and `negative_prompt`; return raw JSON only.

**Variations from one template.** Prefix the prompt with an instruction to generate an image with significantly different nouns, objects, palette and pose from the JSON below, while strictly preserving the original vibe, aesthetic and mood, so the result reads as another image from the same series. You can add a steer such as "make it night time". The payoff is dozens of brand-consistent variations from one approved template.

**Change one key at a time (Atlabs).** To change a result, do not rewrite the prompt. Edit only the relevant key. Change the background to a neon-lit, rain-slicked street and leave Subject, Camera and Lighting alone: same character, new scene.

**Hybrid prompt.** Prose description followed by a fixed `brand_kit` / `constraints` JSON block. It does not need to be valid JSON.

**Other notes**
- Add subject-specific keys freely (`plating_style` for food, `architecture_era` for buildings).
- Delete irrelevant fields rather than leaving them empty or writing "N/A".
- If adherence drops, rewrite the requirement as a prohibition: "all edges sharp" becomes "NO blurred edges".
- Long edit chains drift. Regenerate in a clean session with the full JSON.

## Sources

- fofr, Prompting Nano Banana Pro with JSON: https://www.fofr.ai/prompting-with-json
- Google Cloud, The Ultimate Nano Banana Prompting Guide: https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
- SCHEMA for Gemini 3 Pro Image (arXiv 2602.18903): https://arxiv.org/html/2602.18903v1
- Atlabs, Nano Banana Pro JSON prompting guide: https://www.atlabs.ai/blog/nano-banana-pro-json-prompting-guide-master-structured-ai-image-generation
- Chase Jarvis, Does JSON prompting actually work (counter-view): https://chasejarvis.com/blog/does-json-prompting-actually-work-tested-with-nano-banana/
- Google blog, Introducing Nano Banana Pro: https://blog.google/innovation-and-ai/products/nano-banana-pro/
- Max Woolf: https://minimaxir.com/2025/11/nano-banana-prompts/ ; https://minimaxir.com/2025/12/nano-banana-pro/
- Prompt collections and schemas:
  - https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts (10,000+ curated prompts)
  - https://github.com/ZeroLu/awesome-nanobanana-pro
  - https://gist.github.com/alexewerlof/1d13401a7647339469141dc2960e66a9 (full JSON Schema with camera, lens and film-stock enums)
  - https://github.com/GitHub30/Reproducible-Photorealistic-Nano-Banana-Pro-JSON-Prompts
  - https://github.com/therbta/nano-banana-prompt-archive
  - https://www.reddit.com/r/nanobanana/comments/1neamo4/i_created_a_master_prompt_based_off_googles/
