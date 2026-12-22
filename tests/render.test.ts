import { describe, expect, it } from "vitest";
import { countWords, flattenToProse, render, tidy } from "../src/render.ts";
import { TemplateError, type Template } from "../src/template.ts";

const prose: Template = {
  id: "grok-imagine/test",
  model: "grok-imagine",
  title: "Test",
  description: "Test template",
  format: "prose",
  variables: {
    object: { description: "Object" },
    light: { description: "Light", default: "soft light" },
    extra: { description: "Optional detail", required: false },
  },
  template: "A {{object}} under {{light}}, {{extra}}.",
};

const json: Template = {
  id: "nano-banana-pro/test",
  model: "nano-banana-pro",
  title: "Test",
  description: "Test template",
  format: "json",
  settings: { aspect_ratio: "4:3" },
  variables: { brand: { description: "Brand" }, tagline: { description: "Tagline", required: false } },
  template: { subject: "{{brand}} poster", text: ["{{tagline}}"], camera: { lens: "50mm" } },
};

describe("render", () => {
  it("fills variables and applies defaults", () => {
    const r = render(prose, { object: "mug" });
    expect(r.text).toBe("A mug under soft light.");
  });

  it("throws when a required variable is missing", () => {
    expect(() => render(prose, {})).toThrow(TemplateError);
    expect(() => render(prose, {})).toThrow(/object/);
  });

  it("warns about unknown variables", () => {
    const r = render(prose, { object: "mug", colour: "red" });
    expect(r.warnings.some((w) => w.includes("colour"))).toBe(true);
  });

  it("warns about supplied hex variables that are not six-digit colors without failing", () => {
    const colorTemplate: Template = {
      ...prose,
      variables: {
        ...prose.variables,
        hex_primary: { description: "Primary color" },
        hex_accent: { description: "Accent color" },
        hex_background: { description: "Background color" },
      },
      template: "{{object}} in {{hex_primary}} with {{hex_accent}} and {{hex_background}} accents",
    };
    const r = render(colorTemplate, {
      object: "mug",
      hex_primary: "blue",
      hex_accent: "#12aBcF",
      hex_background: "#12345",
    });

    expect(r.text).toBe("mug in blue with #12aBcF and #12345 accents");
    expect(r.warnings.filter((warning) => warning.includes("hex_primary"))).toHaveLength(1);
    expect(r.warnings.filter((warning) => warning.includes("hex_background"))).toHaveLength(1);
    expect(r.warnings.some((warning) => warning.includes("hex_accent"))).toBe(false);
  });

  it("warns when prose is outside the model's word range", () => {
    const r = render(prose, { object: "mug" });
    expect(r.warnings.some((w) => /words/.test(w))).toBe(true);
  });

  it("renders JSON templates as JSON and drops empty optional values", () => {
    const r = render(json, { brand: "Acme" });
    const parsed = JSON.parse(r.text);
    expect(parsed.subject).toBe("Acme poster");
    expect(parsed.text).toBeUndefined();
    expect(parsed.camera.lens).toBe("50mm");
    expect(r.settings).toEqual({ aspect_ratio: "4:3" });
  });

  it("flattens JSON templates to labeled prose", () => {
    const r = render(json, { brand: "Acme", tagline: "Hello" }, { flatten: true });
    expect(r.text).toContain("SUBJECT: Acme poster");
    expect(r.text).toContain("TEXT: Hello");
    expect(r.text).toContain("CAMERA: lens: 50mm");
  });
});

describe("reference limit warning", () => {
  const withReferences = (model: string, count: number): Template => ({
    ...json,
    id: `${model}/test`,
    model,
    template: { subject: "{{brand}} poster", references: Array.from({ length: count }, (_, i) => `ref-${i + 1}.png`) },
  });
  const limitWarnings = (t: Template) => render(t, { brand: "Acme" }).warnings.filter((w) => /reference images/.test(w));

  it("does not warn when there are no references", () => {
    expect(limitWarnings(json)).toEqual([]);
    expect(limitWarnings(withReferences("nano-banana-pro", 0))).toEqual([]);
  });

  it("does not warn at exactly the model's limit", () => {
    expect(limitWarnings(withReferences("nano-banana-pro", 14))).toEqual([]);
  });

  it("warns when there is one more reference than the limit", () => {
    expect(limitWarnings(withReferences("nano-banana-pro", 15))).toEqual([
      "15 reference images; Nano Banana Pro accepts at most 14",
    ]);
  });

  it("does not warn for a model without a known limit", () => {
    expect(limitWarnings(withReferences("higgsfield-soul", 30))).toEqual([]);
  });
});

describe("helpers", () => {
  it("tidy removes stray punctuation from empty values", () => {
    expect(tidy("a mug ,  under light , .")).toBe("a mug, under light.");
  });

  it("flattenToProse passes strings through", () => {
    expect(flattenToProse("plain")).toBe("plain");
  });

  it("countWords counts whitespace-separated words", () => {
    expect(countWords("  one two\nthree ")).toBe(3);
  });
});
