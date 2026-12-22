/**
 * A tiny JSON Schema checker for the tests, so the project needs no validator dependency.
 *
 * It supports only the keywords that schema/template.schema.json uses:
 *   type (a name or a list of names), enum, const, pattern, minLength, items, uniqueItems,
 *   properties, required, additionalProperties (false or a schema), propertyNames (pattern only),
 *   $ref (local "#/definitions/..." only), if / then / else.
 * Annotation keywords (title, description, default, $schema, definitions) are ignored.
 * Any other keyword throws, so the schema cannot start using one that this file would silently skip.
 */
type Schema = { [key: string]: unknown };

const KNOWN = new Set([
  "$schema", "title", "description", "default", "definitions", "$ref",
  "type", "enum", "const", "pattern", "minLength", "items", "uniqueItems",
  "properties", "required", "additionalProperties", "propertyNames",
  "if", "then", "else",
]);

const typeOf = (v: unknown): string =>
  v === null ? "null" : Array.isArray(v) ? "array" : typeof v === "number" && Number.isInteger(v) ? "integer" : typeof v;

const isType = (v: unknown, name: string): boolean => (name === "number" ? typeof v === "number" : typeOf(v) === name);

export function validateAgainstSchema(root: Schema, value: unknown): string[] {
  const errors: string[] = [];

  const resolve = (ref: string): Schema => {
    if (!ref.startsWith("#/")) throw new Error(`unsupported $ref "${ref}"`);
    let node: unknown = root;
    for (const part of ref.slice(2).split("/")) node = (node as Schema)?.[part];
    if (!node || typeof node !== "object") throw new Error(`unresolved $ref "${ref}"`);
    return node as Schema;
  };

  const check = (schema: Schema, v: unknown, path: string): string[] => {
    const out: string[] = [];
    for (const key of Object.keys(schema)) {
      if (!KNOWN.has(key)) throw new Error(`unsupported schema keyword "${key}" at ${path || "/"}`);
    }
    if (typeof schema.$ref === "string") out.push(...check(resolve(schema.$ref), v, path));

    if (schema.type !== undefined) {
      const names = ([] as string[]).concat(schema.type as string | string[]);
      if (!names.some((n) => isType(v, n))) out.push(`${path || "/"}: expected ${names.join(" or ")}, got ${typeOf(v)}`);
    }
    if (schema.enum && !(schema.enum as unknown[]).includes(v)) out.push(`${path || "/"}: ${JSON.stringify(v)} is not one of ${JSON.stringify(schema.enum)}`);
    if ("const" in schema && v !== schema.const) out.push(`${path || "/"}: must be ${JSON.stringify(schema.const)}`);
    if (typeof v === "string") {
      if (typeof schema.pattern === "string" && !new RegExp(schema.pattern).test(v)) out.push(`${path || "/"}: "${v}" does not match ${schema.pattern}`);
      if (typeof schema.minLength === "number" && v.length < schema.minLength) out.push(`${path || "/"}: shorter than ${schema.minLength}`);
    }
    if (Array.isArray(v)) {
      if (schema.items) v.forEach((item, i) => out.push(...check(schema.items as Schema, item, `${path}/${i}`)));
      if (schema.uniqueItems && new Set(v.map((x) => JSON.stringify(x))).size !== v.length) out.push(`${path || "/"}: items must be unique`);
    }
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const obj = v as Record<string, unknown>;
      const props = (schema.properties ?? {}) as Record<string, Schema>;
      for (const name of (schema.required ?? []) as string[]) {
        if (!(name in obj)) out.push(`${path || "/"}: missing "${name}"`);
      }
      for (const [name, child] of Object.entries(obj)) {
        const childPath = `${path}/${name}`;
        if (schema.propertyNames) {
          const pattern = (schema.propertyNames as Schema).pattern;
          if (typeof pattern === "string" && !new RegExp(pattern).test(name)) out.push(`${childPath}: name does not match ${pattern}`);
        }
        if (name in props) out.push(...check(props[name]!, child, childPath));
        else if (schema.additionalProperties === false) out.push(`${childPath}: unknown key`);
        else if (schema.additionalProperties && typeof schema.additionalProperties === "object") {
          out.push(...check(schema.additionalProperties as Schema, child, childPath));
        }
      }
    }
    if (schema.if) {
      const branch = check(schema.if as Schema, v, path).length === 0 ? schema.then : schema.else;
      if (branch) out.push(...check(branch as Schema, v, path));
    }
    return out;
  };

  errors.push(...check(root, value, ""));
  return errors;
}
