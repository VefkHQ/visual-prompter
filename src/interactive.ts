import { createInterface } from "node:readline/promises";
import type { Readable, Writable } from "node:stream";
import { TemplateError, type Template, type VariableSpec } from "./template.ts";

/** Required variables that have neither a given value nor a default. */
export function missingVariables(t: Template, given: Record<string, string>): [string, VariableSpec][] {
  return Object.entries(t.variables).filter(([name, spec]) => spec.required !== false && !(given[name] ?? spec.default));
}

export function question(name: string, spec: VariableSpec): string {
  return `${name}: ${spec.description}${spec.example ? ` (e.g. ${spec.example})` : ""}\n> `;
}

/** Asks for each missing variable, repeating a question until it gets an answer. Throws when the input ends. */
export async function askMissing(
  t: Template,
  given: Record<string, string>,
  input: Readable = process.stdin,
  output: Writable = process.stderr,
): Promise<Record<string, string>> {
  const missing = missingVariables(t, given);
  const answers: Record<string, string> = {};
  if (!missing.length) return answers;
  const rl = createInterface({ input, output });
  const closed = new AbortController();
  rl.once("close", () => closed.abort());
  try {
    for (const [name, spec] of missing) {
      let value = "";
      while (!value) value = (await rl.question(question(name, spec), { signal: closed.signal })).trim();
      answers[name] = value;
    }
  } catch (e) {
    if (closed.signal.aborted) throw new TemplateError("cancelled, no prompt was rendered");
    throw e;
  } finally {
    rl.close();
  }
  return answers;
}
