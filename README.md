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
| `grok-imagine` | Grok Imagine (xAI) | prose |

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
node dist/cli.js show nano-banana-pro/mockup-print
node dist/cli.js render nano-banana-pro/mockup-print \
  --var brand=Acme --var hex_primary="#2B2BE0" --var surface="pale travertine" \
  --var material="600gsm uncoated card" --var finish=blind-debossed \
  --var tagline="Built to last" --var logo_ref="horizontal lockup, transparent PNG"
```

- `--vars vars.json` reads variables from a file.
- `--flatten` prints a JSON template as labeled prose.
- `--json` prints `{ text, warnings, settings }` for scripts.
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

## Maintainers

How new research from the studio is shared: [docs/maintainer-research-sync.md](docs/maintainer-research-sync.md).

## License

MIT for code, templates and research. The folder `examples/case-studies/` is © VEFK, all rights reserved,
published for learning only. See [LICENSE](LICENSE).
