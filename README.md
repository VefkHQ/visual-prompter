# visual-prompter

Prompt templates and a small generator for image and video models:
**Nano Banana Pro**, **Nano Banana 2.1**, **Higgsfield Soul / Cinema Studio** and **Grok Imagine**.

Each model wants prompts in a different shape. Nano Banana follows structured, JSON-like briefs with reference
roles. Higgsfield wants short prose, with camera and colour set in its UI. Grok Imagine works best with
4–6 positive sentences. `visual-prompter` keeps one tested template per job and model, so you fill in a few
variables and get a prompt in the right shape.

It started as a design studio's internal research on brand mockups and is now open for everyone to extend.

## What's inside

| Folder | What |
|---|---|
| [`prompts/<model>/`](prompts) | Templates, one JSON file each (MIT) |
| [`src/`](src) | The generator: a TypeScript library and a `visual-prompter` CLI |
| [`research/`](research) | Notes on each model, JSON vs prose, reference images and logos, iteration and QA |
| [`examples/case-studies/`](examples/case-studies) | Draft prompt sets from real brand projects, masked. **© VEFK, for learning only, not MIT** |

Sharing an image made with a bundled template? See the [gallery guidelines](docs/gallery.md).

## Supported models

| Model id | Model | Format |
|---|---|---|
| `nano-banana-pro` | Nano Banana Pro (Google) | JSON |
| `nano-banana-2-1` | Nano Banana 2.1 (Google) | JSON |
| `higgsfield-soul` | Higgsfield Soul / Soul Cinema | prose |
| `higgsfield-cinema-studio` | Higgsfield Cinema Studio | prose |
| `gpt-image` | GPT Image 2.5 (OpenAI) | prose |
| `grok-imagine` | Grok Imagine (xAI) | prose |

## Which model for which job?

Start with one of these bundled templates. See the [full routing notes](research/models.md#b-routing-slot-to-model)
for alternatives and jobs without a dedicated template.

| Job | Model | Template ID |
|---|---|---|
| Cover or hero brand mockup | Nano Banana Pro | [`nano-banana-pro/mockup-hero`](prompts/nano-banana-pro/mockup-hero.json) |
| Print or stationery flat-lay | Nano Banana Pro | [`nano-banana-pro/mockup-print`](prompts/nano-banana-pro/mockup-print.json) |
| Packaging or a single product | Nano Banana Pro | [`nano-banana-pro/product-packaging`](prompts/nano-banana-pro/product-packaging.json) |
| Billboard or street poster | Nano Banana Pro | [`nano-banana-pro/mockup-ooh`](prompts/nano-banana-pro/mockup-ooh.json) |
| Device scene for a UI mockup | Nano Banana 2.1 | [`nano-banana-2-1/mockup-device`](prompts/nano-banana-2-1/mockup-device.json) |
| Apparel on a person | Higgsfield Soul | [`higgsfield-soul/apparel-on-body`](prompts/higgsfield-soul/apparel-on-body.json) |
| Abstract texture moodboard | Grok Imagine | [`grok-imagine/texture-mood`](prompts/grok-imagine/texture-mood.json) |
| Typography-led poster | GPT Image 2.5 | [`gpt-image/typographic-poster`](prompts/gpt-image/typographic-poster.json) |
| Atmospheric environment study | Higgsfield Cinema Studio | [`higgsfield-cinema-studio/environment-still`](prompts/higgsfield-cinema-studio/environment-still.json) |

For exact logos, poster artwork or screen UI, composite the original artwork over the generated scene.

## Quick start

Requires Node.js 22 or newer.

```bash
git clone https://github.com/VefkHQ/visual-prompter.git
cd visual-prompter
npm install
npm run build
```

```bash
node dist/cli.js list
node dist/cli.js list --tag mockup --model nano-banana-pro
node dist/cli.js search mockup   # find templates by id, title, description or tag
node dist/cli.js show nano-banana-pro/mockup-print
node dist/cli.js render nano-banana-pro/mockup-print \
  --var brand=Acme --var hex_primary="#2B2BE0" --var surface="pale travertine" \
  --var material="600gsm uncoated card" --var finish=blind-debossed \
  --var tagline="Built to last" --var logo_ref="horizontal lockup, transparent PNG"
```

- `list` shows tags after each title. `--tag` matches a whole tag, ignoring case. Combine it with `--model` to narrow the list further.
- In a terminal, `render` asks for required variables you did not pass. In scripts and pipes it still fails with an error.
- `--vars vars.json` reads variables from a file.
- `--flatten` prints a JSON template as labeled prose.
- `--json` prints `{ text, warnings, settings }` for scripts.
- `--out <file>` writes the prompt (or the `--json` output) to a file; warnings still go to stderr.
- `--copy` also copies the prompt to the clipboard (`pbcopy` on macOS, `clip` on Windows, `wl-copy` or `xclip` on Linux).
- `settings` are things you choose in the tool's UI (aspect ratio, camera), not prompt text.

### As a library

```ts
import { loadTemplates, findTemplate, render } from "visual-prompter";

const t = findTemplate(loadTemplates(), "grok-imagine/texture-mood");
const { text, warnings } = render(t, { material: "crumpled tracing paper", detail: "fine ridges", hex_primary: "#E3E4FC" });
```

## Writing a template

A template is one JSON file at `prompts/<model>/<name>.json`:

```json
{
  "id": "grok-imagine/texture-mood",
  "model": "grok-imagine",
  "title": "Abstract texture mood",
  "description": "Texture or material study for moodboards.",
  "format": "prose",
  "tags": ["texture"],
  "settings": { "aspect_ratio": "1:1" },
  "variables": {
    "material": { "description": "Material", "example": "crumpled tracing paper" },
    "light": { "description": "Light", "default": "Low raking light from the left" }
  },
  "template": "A close-up study of {{material}}. {{light}}."
}
```

- Placeholders are `{{lower_snake_case}}` and must be declared in `variables`.
- A variable is required unless it has a `default` or `"required": false`.
- `format: "json"` templates have an object as `template`. `prose` templates have a string.
- For autocomplete in your editor, add `"$schema": "../../schema/template.schema.json"` as the first key.
- Run `npm test` before opening a PR. It renders every template with its examples.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full checklist.

## Research

Start with [`research/README.md`](research/README.md). Every research file shows when it was last updated and
which model versions it covers. Model facts change fast; check them against the vendor's docs before you rely on
prices or limits.

### Research log

What changed recently is in [`research/CHANGELOG.md`](research/CHANGELOG.md). Open research questions are
[`research` issues](https://github.com/VefkHQ/visual-prompter/labels/research): pick one, test it, and add
your findings with [`research/TEMPLATE.md`](research/TEMPLATE.md).

## Contributing

Issues labelled [`good first issue`](https://github.com/VefkHQ/visual-prompter/labels/good%20first%20issue)
and [`help wanted`](https://github.com/VefkHQ/visual-prompter/labels/help%20wanted) are a good place to start.
New models, new templates, tests and docs are all welcome.

## Contributors

Thanks to everyone who has helped:

- [@Divyanshgupta2580](https://github.com/Divyanshgupta2580): flatten tests for every JSON template (#37)
- [@friedman-max](https://github.com/friedman-max): "Which model for which job?" table (#40)
- [@suirindo](https://github.com/suirindo): gallery submission guidelines (#41)
- [@hub-mayank](https://github.com/hub-mayank): warnings for invalid HEX colour variables (#44)

## Maintainers

How new research from the studio is shared: [docs/maintainer-research-sync.md](docs/maintainer-research-sync.md).

## License

MIT for code, templates and research. The folder `examples/case-studies/` is © VEFK, all rights reserved,
published for learning only. See [LICENSE](LICENSE).
