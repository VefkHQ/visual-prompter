#!/usr/bin/env node
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { copyToClipboard } from "./clipboard.ts";
import { askMissing } from "./interactive.ts";
import { MODELS } from "./models.ts";
import { render } from "./render.ts";
import { DEFAULT_PROMPTS_DIR, TemplateError, checkTemplates, findTemplate, loadTemplates, searchTemplates } from "./template.ts";

const HELP = `visual-prompter — prompts for image and video models from templates

Usage:
  visual-prompter list [--model <id>] [--tag <name>]  List templates
  visual-prompter search <word>                  Find templates by id, title, description or tag
  visual-prompter models                         List supported models
  visual-prompter show <template-id>             Show a template's variables and settings
  visual-prompter render <template-id> [options] Fill a template and print the prompt
  visual-prompter validate                       Check every template

Render options:
  --var key=value     Set a variable (repeatable)
  --vars <file.json>  Read variables from a JSON object
  --flatten           Print JSON templates as labeled prose
  --json              Print { text, warnings, settings } as JSON
  --out <file>        Write the prompt to a file instead of stdout
  --copy              Also copy the prompt to the clipboard

Global options:
  --dir <path>        Template folder (default: bundled prompts/)
  -h, --help          Show this help
`;

export function parseVarFlags(flags: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of flags) {
    const i = f.indexOf("=");
    if (i <= 0) throw new TemplateError(`--var expects key=value, got "${f}"`);
    out[f.slice(0, i).trim()] = f.slice(i + 1);
  }
  return out;
}

function parseCli(argv: string[]) {
  return parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      var: { type: "string", multiple: true },
      vars: { type: "string" },
      model: { type: "string" },
      tag: { type: "string" },
      dir: { type: "string" },
      flatten: { type: "boolean" },
      json: { type: "boolean" },
      out: { type: "string" },
      copy: { type: "boolean" },
      help: { type: "boolean", short: "h" },
    },
  });
}

function givenVariables(values: { var?: string[]; vars?: string }): Record<string, string> {
  const fromFile = values.vars ? (JSON.parse(readFileSync(values.vars, "utf8")) as Record<string, string>) : {};
  return { ...fromFile, ...parseVarFlags(values.var ?? []) };
}

/** For `render` in a terminal: asks for missing variables and returns argv with the answers added as --var flags. */
export async function withAnswers(argv: string[], ask: typeof askMissing = askMissing): Promise<string[]> {
  const { values, positionals } = parseCli(argv);
  const [cmd, id] = positionals;
  if (cmd !== "render" || !id || values.help) return argv;
  const t = findTemplate(loadTemplates(values.dir ?? DEFAULT_PROMPTS_DIR), id);
  const answers = await ask(t, givenVariables(values));
  return [...argv, ...Object.entries(answers).map(([name, value]) => `--var=${name}=${value}`)];
}

export function run(argv: string[], out: (s: string) => void = console.log, err: (s: string) => void = console.error, copy: (text: string) => boolean = copyToClipboard): number {
  const { values, positionals } = parseCli(argv);
  const [cmd, id] = positionals;
  if (values.help || !cmd) {
    out(HELP);
    return 0;
  }
  const dir = values.dir ?? DEFAULT_PROMPTS_DIR;

  switch (cmd) {
    case "models":
      for (const m of MODELS) out(`${m.id.padEnd(26)} ${m.name} (${m.vendor}, ${m.defaultFormat}) — ${m.notes}`);
      return 0;
    case "list": {
      const tag = values.tag?.trim().toLowerCase();
      const templates = loadTemplates(dir).filter((t) =>
        (!values.model || t.model === values.model) &&
        (tag === undefined || t.tags?.some((name) => name.toLowerCase() === tag)),
      );
      for (const t of templates) {
        const tags = t.tags?.length ? ` [${t.tags.join(", ")}]` : "";
        out(`${t.id.padEnd(44)} ${t.title}${tags}`);
      }
      if (!templates.length) err("no templates found");
      return 0;
    }
    case "search": {
      const word = positionals.slice(1).join(" ");
      if (!word.trim()) throw new TemplateError("search needs a word");
      const found = searchTemplates(loadTemplates(dir), word);
      for (const t of found) out(`${t.id.padEnd(44)} ${t.title}`);
      if (!found.length) err(`no templates match "${word.trim()}"`);
      return 0;
    }
    case "validate": {
      const { templates, problems } = checkTemplates(dir);
      for (const p of problems) {
        err(`✗ ${p.id}`);
        for (const e of p.errors) err(`    ${e}`);
      }
      out(`${templates.length} valid, ${problems.length} invalid`);
      return problems.length ? 1 : 0;
    }
    case "show": {
      if (!id) throw new TemplateError("show needs a template id");
      const t = findTemplate(loadTemplates(dir), id);
      out(`${t.title}  [${t.id}, ${t.format}]\n${t.description}\n`);
      out("Variables:");
      for (const [name, v] of Object.entries(t.variables)) {
        const flags = [v.required === false ? "optional" : "required", v.default ? `default: ${v.default}` : "", v.example ? `e.g. ${v.example}` : ""]
          .filter(Boolean)
          .join(", ");
        out(`  ${name.padEnd(20)} ${v.description} (${flags})`);
      }
      if (t.settings && Object.keys(t.settings).length) {
        out("\nSet in the tool's UI (not part of the prompt):");
        for (const [k, v] of Object.entries(t.settings)) out(`  ${k}: ${v}`);
      }
      return 0;
    }
    case "render": {
      if (!id) throw new TemplateError("render needs a template id");
      const t = findTemplate(loadTemplates(dir), id);
      const result = render(t, givenVariables(values), { flatten: values.flatten });
      const write = values.out ? (s: string) => writeFileSync(values.out as string, `${s}\n`) : out;
      if (values.copy) err(copy(result.text) ? "copied to clipboard" : "note: no clipboard tool found, prompt not copied");
      if (values.json) {
        write(JSON.stringify(result, null, 2));
        if (values.out) err(`wrote ${values.out}`);
        return 0;
      }
      write(result.text);
      if (values.out) err(`wrote ${values.out}`);
      for (const w of result.warnings) err(`warning: ${w}`);
      if (Object.keys(result.settings).length) {
        err(`\nSet in the UI: ${Object.entries(result.settings).map(([k, v]) => `${k}=${v}`).join(", ")}`);
      }
      return 0;
    }
    default:
      err(`unknown command "${cmd}"\n`);
      out(HELP);
      return 1;
  }
}

const isMain = !!process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;
if (isMain) {
  try {
    const argv = process.argv.slice(2);
    process.exitCode = run(process.stdin.isTTY ? await withAnswers(argv) : argv);
  } catch (e) {
    console.error(`error: ${(e as Error).message}`);
    process.exitCode = 1;
  }
}
