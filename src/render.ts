import { getModel } from "./models.ts";
import { PLACEHOLDER, TemplateError, type Template, type TemplateBody } from "./template.ts";

export interface RenderResult {
  /** The prompt, ready to paste. JSON templates render as pretty-printed JSON. */
  text: string;
  /** Non-fatal notes: unknown variables, word count outside the model's range, too many reference images. */
  warnings: string[];
  /** UI settings to choose by hand in the tool (aspect ratio, camera, …). */
  settings: Record<string, string>;
}

export interface RenderOptions {
  /** Render JSON templates as labeled prose instead of JSON. */
  flatten?: boolean;
}

/** Resolves every variable: given value, then default. Throws if a required one is missing. */
export function resolveVariables(t: Template, given: Record<string, string>): Record<string, string> {
  const values: Record<string, string> = {};
  const missing: string[] = [];
  for (const [name, spec] of Object.entries(t.variables)) {
    const v = given[name] ?? spec.default;
    if (v === undefined || v === "") {
      if (spec.required !== false) missing.push(name);
      values[name] = "";
    } else {
      values[name] = v;
    }
  }
  if (missing.length) {
    throw new TemplateError(`${t.id}: missing required variable(s): ${missing.join(", ")}`);
  }
  return values;
}

function fill(node: TemplateBody, values: Record<string, string>): TemplateBody {
  if (typeof node === "string") return node.replace(PLACEHOLDER, (_, name: string) => values[name] ?? "");
  if (Array.isArray(node)) return node.map((n) => fill(n, values));
  if (node && typeof node === "object") {
    const out: { [key: string]: TemplateBody } = {};
    for (const [k, v] of Object.entries(node)) out[k] = fill(v, values);
    return out;
  }
  return node;
}

/** Tidies text left behind by empty optional variables. */
export function tidy(text: string): string {
  return text
    .replace(/[ \t]+/g, " ")
    .replace(/ ([,.;:])/g, "$1")
    .replace(/,\s*,/g, ",")
    .replace(/,\s*([.;:])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/ +\n/g, "\n")
    .trim();
}

function tidyBody(node: TemplateBody): TemplateBody {
  if (typeof node === "string") return tidy(node);
  if (Array.isArray(node)) return node.map(tidyBody).filter((n) => n !== "");
  if (node && typeof node === "object") {
    const out: { [key: string]: TemplateBody } = {};
    for (const [k, v] of Object.entries(node)) {
      const t = tidyBody(v);
      if (t !== "" && !(Array.isArray(t) && t.length === 0)) out[k] = t;
    }
    return out;
  }
  return node;
}

function label(key: string): string {
  return key.replace(/_/g, " ").toUpperCase();
}

/** Turns a JSON body into labeled prose ("SUBJECT: …"), one line per top-level key. */
export function flattenToProse(body: TemplateBody): string {
  if (typeof body === "string") return body;
  const inline = (n: TemplateBody): string => {
    if (typeof n === "string") return n;
    if (Array.isArray(n)) return n.map(inline).join("; ");
    if (n && typeof n === "object") {
      return Object.entries(n)
        .map(([k, v]) => `${k.replace(/_/g, " ")}: ${inline(v)}`)
        .join(", ");
    }
    return String(n);
  };
  if (!body || typeof body !== "object" || Array.isArray(body)) return inline(body);
  return Object.entries(body)
    .map(([k, v]) => `${label(k)}: ${inline(v)}`)
    .join("\n");
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/** Counts the entries of a JSON template's top-level `references` list; 0 when there is none. */
export function countReferences(body: TemplateBody): number {
  if (!body || typeof body !== "object" || Array.isArray(body)) return 0;
  return Array.isArray(body.references) ? body.references.length : 0;
}

export function render(t: Template, given: Record<string, string> = {}, opts: RenderOptions = {}): RenderResult {
  const warnings: string[] = [];
  for (const name of Object.keys(given)) {
    if (!(name in t.variables)) {
      warnings.push(`unknown variable "${name}" was ignored`);
    } else if (name.startsWith("hex_") && !/^#[0-9a-f]{6}$/i.test(given[name])) {
      warnings.push(`variable "${name}" should be a six-digit hex color in the form #RRGGBB`);
    }
  }
  const values = resolveVariables(t, given);
  const filled = tidyBody(fill(t.template, values));

  let text: string;
  if (t.format === "prose" || typeof filled === "string") text = String(filled);
  else if (opts.flatten) text = flattenToProse(filled);
  else text = JSON.stringify(filled, null, 2);

  const model = getModel(t.model);
  if (model?.wordRange && (t.format === "prose" || opts.flatten)) {
    const n = countWords(text);
    const [min, max] = model.wordRange;
    if (n < min || n > max) warnings.push(`${n} words; ${model.name} works best with ${min}–${max}`);
  }
  if (model?.maxReferences !== undefined) {
    const n = countReferences(filled);
    if (n > model.maxReferences) {
      warnings.push(`${n} reference images; ${model.name} accepts at most ${model.maxReferences}`);
    }
  }
  return { text, warnings, settings: { ...(t.settings ?? {}) } };
}
