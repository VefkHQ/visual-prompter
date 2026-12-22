import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MODELS } from "../src/models.ts";
import { loadTemplates, validateTemplate } from "../src/template.ts";
import { validateAgainstSchema } from "./json-schema.ts";

const schema = JSON.parse(readFileSync(new URL("../schema/template.schema.json", import.meta.url), "utf8"));
const templates = loadTemplates();
const valid = templates[0]!;
const problems = (t: unknown) => validateAgainstSchema(schema, t).join("\n");

describe("schema/template.schema.json", () => {
  it.each(templates.map((t) => [t.id, t] as const))("%s matches the schema", (_id, t) => {
    expect(validateAgainstSchema(schema, t)).toEqual([]);
  });

  it("lists exactly the models in MODELS", () => {
    expect([...schema.properties.model.enum].sort()).toEqual(MODELS.map((m) => m.id).sort());
  });

  it("accepts a $schema key, which the loader also allows", () => {
    const t = { $schema: "../../schema/template.schema.json", ...valid };
    expect(problems(t)).toBe("");
    expect(validateTemplate(t, valid.id)).toEqual([]);
  });

  describe("the checker rejects broken templates", () => {
    it("a misspelled key", () => {
      expect(problems({ ...valid, titel: "x" })).toMatch(/titel: unknown key/);
    });
    it("an unknown model", () => {
      expect(problems({ ...valid, model: "nope" })).toMatch(/not one of/);
    });
    it("a missing required field", () => {
      const { title: _title, ...rest } = valid;
      expect(problems(rest)).toMatch(/missing "title"/);
    });
    it("an upper-case variable name", () => {
      expect(problems({ ...valid, variables: { ...valid.variables, Brand: { description: "x" } } })).toMatch(/Brand: name does not match/);
    });
    it("an unknown key inside a variable", () => {
      expect(problems({ ...valid, variables: { x: { description: "d", exmaple: "e" } } })).toMatch(/exmaple: unknown key/);
    });
    it("a prose template with an object body", () => {
      expect(problems({ ...valid, format: "prose", template: { a: "b" } })).toMatch(/\/template: expected string/);
    });
    it("a json template with a string body", () => {
      expect(problems({ ...valid, format: "json", template: "text" })).toMatch(/\/template: expected object/);
    });
    it("duplicate tags", () => {
      expect(problems({ ...valid, tags: ["a", "a"] })).toMatch(/must be unique/);
    });
  });

  it("the checker refuses schema keywords it does not implement", () => {
    expect(() => validateAgainstSchema({ anyOf: [] }, {})).toThrow(/unsupported schema keyword "anyOf"/);
  });
});
