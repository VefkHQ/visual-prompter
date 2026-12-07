# Example outputs gallery guidelines

The gallery is for outputs generated with the bundled [prompt templates](../prompts/). A gallery
entry shows one possible result, not a guarantee that the same settings always generate it.
Do not submit the files used in a client project or the source images in [case studies](../examples/case-studies/).

## What to submit

- Submit only an image you generated yourself and are allowed to share in this repository. The same
  applies to any inputs you use: don't include someone else's reference image or an output made from
  a reference you lack permission to use.
- Use fictional names and generic designs. No real brands, logos, identifiable people, private
  information, or client assets. Check the image itself as well as the metadata.
- Export one WebP or JPEG per example. Keep the longest side at or below 1,600 px and the file under
  500 KB, matching the [research image guidelines](../research/TEMPLATE.md). Provide concise alt
  text and a descriptive, lower-case file name.

## Information to include

Provide the model name and its exact version or API ID, the template ID, and the variable values
actually supplied. Include UI settings used (such as aspect ratio), separately from template
variables. Record the seed if the model exposes one. If a model or seed is not shown, mark it
as unavailable rather than inferring it. Do not include API keys, real file paths, or unpublished references.

For example, this is a metadata sample, not a generated gallery entry:

```yaml
model: "Grok Imagine (replace with the actual version or API ID used)"
template_id: "grok-imagine/texture-mood"
variables:
  material: "crumpled tracing paper"
  detail: "fine ridges catching the light"
  hex_primary: "#2B2BE0"
settings:
  aspect_ratio: "1:1"
seed: "not exposed"
alt: "Close-up of paper ridges with a blue tint."
```

The [texture template](../prompts/grok-imagine/texture-mood.json) supplies defaults for
`style` and `light` when they aren't passed. If you override a default, include the actual input.
For all submissions, follow the [contribution guidelines](../CONTRIBUTING.md).
