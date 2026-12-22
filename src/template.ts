import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { getModel, type PromptFormat } from "./models.ts";

export interface VariableSpec {
  description: string;
  required?: boolean;
  default?: string;
  example?: string;
}

export type TemplateBody = string | { [key: string]: TemplateBody } | TemplateBody[] | number | boolean | null;

export interface Template {
  /** Optional path to schema/template.schema.json, so editors can autocomplete. Ignored when rendering. */
  $schema?: string;
  /** `<model>/<name>`, matching the file path under prompts/. */
  id: string;
  model: string;
  title: string;
  description: string;
  format: PromptFormat;
  tags?: string[];
  /** Settings chosen in the tool's UI. Shown to the user, never sent as prompt text. */
  settings?: Record<string, string>;
  variables: Record<string, VariableSpec>;
  template: TemplateBody;
}

/** `{{name}}` placeholders. Names are lower snake case. */
export const PLACEHOLDER = /\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g;

/** The prompts/ folder shipped with the package (works from src/ and dist/). */
export const DEFAULT_PROMPTS_DIR = fileURLToPath(new URL("../prompts/", import.meta.url));

/** Every placeholder name used anywhere in a template body. */
export function findPlaceholders(body: TemplateBody): Set<string> {
  const found = new Set<string>();
  const walk = (node: TemplateBody): void => {
    if (typeof node === "string") {
      for (const m of node.matchAll(PLACEHOLDER)) found.add(m[1]!);
    } else if (Array.isArray(node)) {
      node.forEach(walk);
    } else if (node && typeof node === "object") {
      Object.values(node).forEach(walk);
    }
  };
  walk(body);
  return found;
}

/** Checks a parsed template. Returns a list of problems; empty means valid. */
export function validateTemplate(t: unknown, expectedId?: string): string[] {
  const errors: string[] = [];
  if (!t || typeof t !== "object") return ["template must be a JSON object"];
  const tpl = t as Partial<Template>;
  for (const key of ["id", "model", "title", "description", "format"] as const) {
    if (typeof tpl[key] !== "string" || !tpl[key]) errors.push(`missing or empty "${key}"`);
  }
  if (tpl.format && tpl.format !== "json" && tpl.format !== "prose") errors.push(`"format" must be "json" or "prose"`);
  if (tpl.model && !getModel(tpl.model)) errors.push(`unknown model "${tpl.model}"`);
  if (tpl.id && tpl.model && !tpl.id.startsWith(`${tpl.model}/`)) errors.push(`id "${tpl.id}" must start with "${tpl.model}/"`);
  if (expectedId && tpl.id && tpl.id !== expectedId) errors.push(`id "${tpl.id}" does not match file path "${expectedId}"`);
  if (tpl.template === undefined) errors.push(`missing "template"`);
  if (tpl.format === "prose" && tpl.template !== undefined && typeof tpl.template !== "string") {
    errors.push(`prose templates must have a string "template"`);
  }
  if (!tpl.variables || typeof tpl.variables !== "object") {
    errors.push(`missing "variables"`);
    return errors;
  }
  const used = tpl.template === undefined ? new Set<string>() : findPlaceholders(tpl.template);
  for (const name of used) {
    if (!(name in tpl.variables)) errors.push(`placeholder "{{${name}}}" is not declared in "variables"`);
  }
  for (const [name, spec] of Object.entries(tpl.variables)) {
    if (!/^[a-z][a-z0-9_]*$/.test(name)) errors.push(`variable "${name}" must be lower_snake_case`);
    if (!spec || typeof spec.description !== "string" || !spec.description) errors.push(`variable "${name}" needs a description`);
    if (!used.has(name)) errors.push(`variable "${name}" is declared but never used`);
  }
  return errors;
}

function listJsonFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...listJsonFiles(full));
    else if (entry.endsWith(".json")) out.push(full);
  }
  return out.sort();
}

export class TemplateError extends Error {}

export interface TemplateProblem {
  id: string;
  errors: string[];
}

/** Checks every template under `dir` and returns all problems instead of stopping at the first. */
export function checkTemplates(dir: string = DEFAULT_PROMPTS_DIR): { templates: Template[]; problems: TemplateProblem[] } {
  const templates: Template[] = [];
  const problems: TemplateProblem[] = [];
  for (const file of listJsonFiles(dir)) {
    const id = relative(dir, file).split(sep).join("/").replace(/\.json$/, "");
    let parsed: unknown;
    try {
      parsed = JSON.parse(readFileSync(file, "utf8"));
    } catch (e) {
      problems.push({ id, errors: [`invalid JSON (${(e as Error).message})`] });
      continue;
    }
    const errors = validateTemplate(parsed, id);
    if (errors.length) problems.push({ id, errors });
    else templates.push(parsed as Template);
  }
  return { templates, problems };
}

/** Loads and validates every template under `dir`. Throws if any file is invalid. */
export function loadTemplates(dir: string = DEFAULT_PROMPTS_DIR): Template[] {
  const { templates, problems } = checkTemplates(dir);
  if (problems.length) {
    throw new TemplateError(problems.map((p) => `${p.id}: ${p.errors.join("; ")}`).join("\n"));
  }
  return templates;
}

/** Templates whose id, title, description or tags contain `word`, ignoring case. A blank word matches nothing. */
export function searchTemplates(templates: Template[], word: string): Template[] {
  const needle = word.trim().toLowerCase();
  if (!needle) return [];
  return templates.filter((t) =>
    [t.id, t.title, t.description, ...(t.tags ?? [])].some((s) => s.toLowerCase().includes(needle)),
  );
}

export function findTemplate(templates: Template[], id: string): Template {
  const t = templates.find((x) => x.id === id);
  if (!t) {
    const close = templates.filter((x) => x.id.includes(id)).map((x) => x.id);
    const hint = close.length ? ` Did you mean: ${close.join(", ")}?` : "";
    throw new TemplateError(`template "${id}" not found.${hint}`);
  }
  return t;
}
