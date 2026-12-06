---
last_updated: 2026-12-06
evidence_as_of: 2026-11-16
models: "Nano Banana Pro; Nano Banana 2.1; Grok Imagine Image 2.0"
status: reviewed
---

# References and logos

How to feed reference images to Nano Banana and other models, and how to keep logos exact. Sources are in [models.md](models.md) (A4, A6, C2) unless noted. Where a point comes from a third-party guide, treat it as practical advice, not a vendor guarantee.

## Core principle

Use text to direct the image; use references to lock what must not drift. Give every reference one role.

## Reference roles

Label each image ("Image 1", "Image 2", ...) and give it one role. Never pass a reference without a role.

| Role | Use for | Instruction pattern |
|---|---|---|
| exact | Logo, product, UI: anything that must be copied faithfully | "Image 1 is the sole authority for the artwork. Reproduce it exactly." |
| likeness | A person or character | "Keep the face and likeness of the person in Image 2." |
| style | Mood, lighting, color grade | "Take only the lighting and color mood from Image 3. Ignore its composition." |
| material | Surface, texture, fabric | "Take only the material finish from Image 4." |

Tips
- A role entry should also say what to take and what to ignore ("keep" and "ignore").
- Start with 2–4 references. Put the must-keep items in the first slots (a third-party guide suggests the first 6).
- Sort constraints into must keep, can adapt, should avoid.
- Remove a reference that repeats another one's role. Match perspective and lighting across references so they do not fight.
- Upload order is not guaranteed to map to "Image N" in every interface. Add a short description next to the number ("Image 2, the brushed aluminium swatch") so the match holds even if the order is mixed up.
- If a reference's composition is copied too literally, switch its role to style or material and add "ignore its composition", or drop it.
- Once a hero frame is chosen, use it as a style reference for the rest of the set.
- Third-party images: take style only, never composition, text or logos.

## Logo preparation

- Use a clean, high-resolution, approved logo on a transparent background, already in the color it should appear in. Asking the model to recolor a white logo produced wrong geometry.
- Never ask the model to rebuild a logo from the brand name.

## Logo-lock clause

Add to the prompt for every model:

> Image 1 is the {BRAND} logo and is the sole authority for the artwork. Reproduce it exactly as supplied: same silhouette, letterforms, openings, spacing, proportions and color {HEX}. Do not redraw, reinterpret, add or remove letters. Apply it only onto the {MATERIAL} surface as if [printed / embossed / debossed / foil-stamped], following that surface's perspective, curvature, texture and lighting, with no square tile, sticker, badge, plaque or separate floating logo.

For fabric, add Google's phrasing: "printed on the fabric, following the folds."

## Drift fix

If the logo geometry drifts:

> Correct only this observed mismatch: [describe the exact geometry error]. Preserve everything else exactly as is.

Re-attach the logo as Image 1 and repeat the preserve clause. In multi-turn chats, if drift accumulates, start a fresh turn from the best image.

## Composite after two failures

If the logo or text is still wrong after two attempts, stop prompting for it. Generate the scene without the logo (a blank, unprinted surface) and place the real vector in Figma or Photoshop. Also composite from the start when the logo must be pixel-exact, such as covers.

## The model does not draw UI or text

Generated UI, small text and long headlines are unreliable.

- Ask for a blank surface: "blank unprinted label area", a flat screen, a blank billboard.
- Leave a flat, plain color plate where the artwork goes. Keep the plate matte and uniform, with no texture, glow, reflection or pixel pattern, because those are added later.
- Composite the real UI, poster or logo afterwards. Device screens should always be real UI.
- If text must be generated, keep it to 1–4 words in quotes, name the font, and render at 2K or 4K.
- If a key color on the plate bleeds onto hands or surroundings, describe the surroundings in neutral colors, do not emphasize the key color, or switch to a gray plate.

## When to use which tool

- Nano Banana Pro or 2.1: logo as Image 1 plus a material reference, with logo-lock.
- Grok Imagine 2.0: attach the logo as a source image and region-edit only the logo area.
- Higgsfield Soul: weak at logos; shoot the person first, then add the logo with a Nano Banana edit or composite.
- Higgsfield Soul Cinema: a reference image disables the prompt field, so do not attach one.
