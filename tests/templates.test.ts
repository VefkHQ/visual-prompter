import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { run } from "../src/cli.ts";
import { MODELS } from "../src/models.ts";
import { render } from "../src/render.ts";
import { findPlaceholders, findTemplate, loadTemplates, searchTemplates, validateTemplate } from "../src/template.ts";

const templates = loadTemplates();

describe("bundled templates", () => {
  it("loads and validates every template", () => {
    expect(templates.length).toBeGreaterThan(0);
  });

  it("covers every supported model", () => {
    for (const m of MODELS) expect(templates.some((t) => t.model === m.id)).toBe(true);
  });

  it.each(templates.map((t) => [t.id, t] as const))("%s renders with its examples and defaults", (_id, t) => {
    const vars: Record<string, string> = {};
    for (const [name, spec] of Object.entries(t.variables)) {
      if (!spec.default) vars[name] = spec.example ?? name;
    }
    const r = render(t, vars);
    expect(r.text).not.toMatch(/\{\{/);
    if (t.format === "json") expect(() => JSON.parse(r.text)).not.toThrow();
  });

  const jsonTemplates = templates.filter((t) => t.format === "json");
  it.each(jsonTemplates.map((t) => [t.id, t] as const))("%s renders cleanly with flatten: true", (_id, t) => {
    const vars: Record<string, string> = {};
    for (const [name, spec] of Object.entries(t.variables)) {
      if (!spec.default) vars[name] = spec.example ?? name;
    }
    const r = render(t, vars, { flatten: true });
    expect(r.text).not.toMatch(/\{\{/);
    for (const line of r.text.split("\n")) {
      expect(line).not.toMatch(/^[A-Z0-9 _-]+:\s*$/);
    }
  });
});

describe("validateTemplate", () => {
  const base = {
    id: "grok-imagine/x",
    model: "grok-imagine",
    title: "X",
    description: "X",
    format: "prose",
    variables: { a: { description: "A" } },
    template: "{{a}}",
  };

  it("accepts a valid template", () => {
    expect(validateTemplate(base)).toEqual([]);
  });

  it("flags undeclared placeholders", () => {
    expect(validateTemplate({ ...base, template: "{{a}} {{b}}" }).join()).toMatch(/\{\{b\}\}/);
  });

  it("flags unused variables", () => {
    expect(validateTemplate({ ...base, variables: { ...base.variables, c: { description: "C" } } }).join()).toMatch(/never used/);
  });

  it("flags unknown models and mismatched ids", () => {
    expect(validateTemplate({ ...base, model: "nope" }).join()).toMatch(/unknown model/);
    expect(validateTemplate(base, "grok-imagine/y").join()).toMatch(/does not match/);
  });

  it("finds placeholders in nested bodies", () => {
    expect([...findPlaceholders({ a: ["{{x}}", { b: "{{ y }}" }] })].sort()).toEqual(["x", "y"]);
  });

  it("suggests close ids when a template is missing", () => {
    expect(() => findTemplate(templates, "mockup")).toThrow(/Did you mean/);
  });
});

describe("searchTemplates", () => {
  it("matches id, title, description and tags, ignoring case", () => {
    const [t] = templates;
    expect(searchTemplates(templates, t.id.toUpperCase()).map((x) => x.id)).toContain(t.id);
    expect(searchTemplates(templates, t.title.toLowerCase()).map((x) => x.id)).toContain(t.id);
    const tagged = templates.find((x) => x.tags?.length);
    if (tagged) expect(searchTemplates(templates, tagged.tags![0].toUpperCase()).map((x) => x.id)).toContain(tagged.id);
  });

  it("matches only what contains the word", () => {
    const hits = searchTemplates(templates, "mockup");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.length).toBeLessThan(templates.length);
  });

  it("returns nothing for a blank or unknown word", () => {
    expect(searchTemplates(templates, "")).toEqual([]);
    expect(searchTemplates(templates, "   ")).toEqual([]);
    expect(searchTemplates(templates, "zzz-no-such-template")).toEqual([]);
  });
});

describe("cli", () => {
  const capture = (args: string[]) => {
    const out: string[] = [];
    const err: string[] = [];
    const code = run(args, (s) => out.push(s), (s) => err.push(s));
    return { code, out: out.join("\n"), err: err.join("\n") };
  };

  it("prints help with no command", () => {
    expect(capture([]).out).toMatch(/Usage/);
  });

  it("lists templates filtered by model", () => {
    const r = capture(["list", "--model", "grok-imagine"]);
    expect(r.out).toMatch(/grok-imagine\//);
    expect(r.out).not.toMatch(/nano-banana/);
  });

  it("search lists matching templates", () => {
    const r = capture(["search", "MOCKUP"]);
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/mockup/i);
    expect(r.err).toBe("");
  });

  it("search says so when nothing matches", () => {
    const r = capture(["search", "zzz-no-such-template"]);
    expect(r.code).toBe(0);
    expect(r.out).toBe("");
    expect(r.err).toContain('no templates match "zzz-no-such-template"');
  });

  it("search without a word is an error and help lists the command", () => {
    expect(() => capture(["search"])).toThrow(/search needs a word/);
    expect(capture([]).out).toMatch(/search <word>/);
  });

  it("show prints the template's title, description and variables", () => {
    const r = capture(["show", "nano-banana-pro/edit-one-change"]);
    expect(r.code).toBe(0);
    expect(r.err).toBe("");
    expect(r.out).toBe(
      [
        "Edit: change one element  [nano-banana-pro/edit-one-change, json]",
        "Iteration helper. Changes exactly one element of an existing image and keeps the rest. Pair with the drift fix for logo geometry.",
        "",
        "Variables:",
        "  element              The element to change (required, e.g. background wall)",
        "  new                  What it becomes (required, e.g. warm off-white plaster)",
        "  geometry_error       Observed mismatch to correct (optional) (optional, e.g. the logo's counter is closed)",
      ].join("\n"),
    );
  });

  it("show lists UI settings when the template has them", () => {
    const r = capture(["show", "grok-imagine/mood-product"]);
    expect(r.code).toBe(0);
    expect(r.out).toContain("Set in the tool's UI (not part of the prompt):");
    expect(r.out).toContain("  aspect_ratio: 4:5");
  });

  it("renders with --var and --json", () => {
    const r = capture(["render", "nano-banana-pro/edit-one-change", "--var", "element=wall", "--var", "new=plaster", "--json"]);
    const parsed = JSON.parse(r.out);
    expect(parsed.text).toContain("change only the wall to plaster");
  });

  it("render --vars reads variables from a JSON file", () => {
    const file = join(mkdtempSync(join(tmpdir(), "vp-")), "vars.json");
    writeFileSync(file, JSON.stringify({ element: "wall", new: "plaster" }));
    const r = capture(["render", "nano-banana-pro/edit-one-change", "--vars", file, "--json"]);
    expect(r.code).toBe(0);
    expect(r.err).toBe("");
    expect(JSON.parse(r.out).text).toContain("change only the wall to plaster");
  });

  it("render --var overrides values from --vars", () => {
    const file = join(mkdtempSync(join(tmpdir(), "vp-")), "vars.json");
    writeFileSync(file, JSON.stringify({ element: "wall", new: "plaster" }));
    const r = capture(["render", "nano-banana-pro/edit-one-change", "--vars", file, "--var", "new=cream", "--json"]);
    expect(r.code).toBe(0);
    expect(JSON.parse(r.out).text).toContain("change only the wall to cream");
  });

  it("render --out writes the prompt to a file, not stdout", () => {
    const file = join(mkdtempSync(join(tmpdir(), "vp-")), "prompt.txt");
    const r = capture(["render", "nano-banana-pro/edit-one-change", "--var", "element=wall", "--var", "new=plaster", "--out", file]);
    expect(r.code).toBe(0);
    expect(r.out).toBe("");
    expect(r.err).toContain(`wrote ${file}`);
    expect(readFileSync(file, "utf8")).toContain("change only the wall to plaster");
  });

  it("render --out with --json writes JSON to the file", () => {
    const file = join(mkdtempSync(join(tmpdir(), "vp-")), "prompt.json");
    capture(["render", "nano-banana-pro/edit-one-change", "--var", "element=wall", "--var", "new=plaster", "--json", "--out", file]);
    expect(JSON.parse(readFileSync(file, "utf8")).text).toContain("change only the wall to plaster");
  });

  it("validate reports every invalid template and exits 1", () => {
    const dir = mkdtempSync(join(tmpdir(), "vp-"));
    mkdirSync(join(dir, "grok-imagine"));
    writeFileSync(join(dir, "grok-imagine", "broken.json"), "{ not json");
    writeFileSync(join(dir, "grok-imagine", "wrong.json"), JSON.stringify({ id: "grok-imagine/other", model: "grok-imagine", title: "T", description: "D", format: "prose", variables: {}, template: "{{x}}" }));
    const r = capture(["validate", "--dir", dir]);
    expect(r.code).toBe(1);
    expect(r.err).toMatch(/grok-imagine\/broken/);
    expect(r.err).toMatch(/grok-imagine\/wrong/);
    expect(r.out).toMatch(/0 valid, 2 invalid/);
  });

  it("validate passes on bundled templates", () => {
    const r = capture(["validate"]);
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/0 invalid/);
  });

  it("returns 1 for an unknown command", () => {
    expect(capture(["nope"]).code).toBe(1);
  });
});
