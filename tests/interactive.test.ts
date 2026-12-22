import { spawnSync } from "node:child_process";
import { PassThrough } from "node:stream";
import { describe, expect, it } from "vitest";
import { run, withAnswers } from "../src/cli.ts";
import { askMissing, missingVariables } from "../src/interactive.ts";
import { TemplateError, type Template } from "../src/template.ts";

const template: Template = {
  id: "grok-imagine/test",
  model: "grok-imagine",
  title: "Test",
  description: "Test template",
  format: "prose",
  variables: {
    object: { description: "Object", example: "mug" },
    place: { description: "Place" },
    light: { description: "Light", default: "soft light" },
    extra: { description: "Optional detail", required: false },
  },
  template: "A {{object}} in {{place}} under {{light}}, {{extra}}.",
};

/** Runs askMissing like a person at a terminal: one line is typed after each question appears; `end` closes the input after the last. */
function ask(lines: string[], given: Record<string, string> = {}, end = true) {
  const input = new PassThrough();
  const output = new PassThrough();
  let shown = "";
  let next = 0;
  output.on("data", (chunk) => {
    shown += chunk;
    if (next < lines.length) input.write(`${lines[next++]}\n`);
    else if (end) input.end();
  });
  const result = askMissing(template, given, input, output);
  if (!lines.length && end) input.end();
  return { result, shown: () => shown };
}

describe("missingVariables", () => {
  it("lists required variables that have no value and no default", () => {
    expect(missingVariables(template, {}).map(([name]) => name)).toEqual(["object", "place"]);
  });

  it("skips variables that were given", () => {
    expect(missingVariables(template, { object: "mug" }).map(([name]) => name)).toEqual(["place"]);
  });

  it("skips variables with a default and optional variables", () => {
    expect(missingVariables(template, { object: "mug", place: "kitchen" })).toEqual([]);
  });

  it("treats an empty given value as missing", () => {
    expect(missingVariables(template, { object: "", place: "kitchen" }).map(([name]) => name)).toEqual(["object"]);
  });
});

describe("askMissing", () => {
  it("asks for each missing variable and returns the answers", async () => {
    const { result, shown } = ask(["mug", "kitchen"]);
    expect(await result).toEqual({ object: "mug", place: "kitchen" });
    expect(shown()).toContain("object: Object (e.g. mug)");
    expect(shown()).toContain("place: Place");
  });

  it("does not ask for a variable that was given", async () => {
    const { result, shown } = ask(["kitchen"], { object: "mug" });
    expect(await result).toEqual({ place: "kitchen" });
    expect(shown()).not.toContain("object:");
  });

  it("asks nothing when nothing is missing", async () => {
    const { result, shown } = ask([], { object: "mug", place: "kitchen" }, false);
    expect(await result).toEqual({});
    expect(shown()).toBe("");
  });

  it("repeats the question after a blank answer and trims the answer", async () => {
    const { result, shown } = ask(["", "   ", "  mug  ", "kitchen"]);
    expect(await result).toEqual({ object: "mug", place: "kitchen" });
    expect(shown().match(/object: Object/g)).toHaveLength(3);
  });

  it("fails with a TemplateError when the input ends early", async () => {
    const { result } = ask(["mug"]);
    await expect(result).rejects.toThrow(TemplateError);
    await expect(result).rejects.toThrow(/cancelled/);
  });
});

describe("withAnswers", () => {
  const argv = ["render", "grok-imagine/mood-product", "--var", "brand=Acme"];

  it("passes the given variables to the asker and adds the answers as --var flags", async () => {
    let seen: Record<string, string> = {};
    const out = await withAnswers(argv, async (_t, given) => {
      seen = given;
      return { object: "mug" };
    });
    expect(seen).toEqual({ brand: "Acme" });
    expect(out).toEqual([...argv, "--var=object=mug"]);
  });

  it("returns argv unchanged when there are no answers", async () => {
    expect(await withAnswers(argv, async () => ({}))).toEqual(argv);
  });

  it("does not ask for anything but a render with a template id", async () => {
    const never = async (): Promise<Record<string, string>> => {
      throw new Error("should not ask");
    };
    for (const args of [["list"], ["render"], [...argv, "--help"]]) {
      expect(await withAnswers(args, never)).toEqual(args);
    }
  });
});

describe("render without a terminal", () => {
  it("still fails with the missing-variable error and prints nothing", () => {
    const out: string[] = [];
    expect(() => run(["render", "grok-imagine/mood-product"], (s) => out.push(s), () => {})).toThrow(
      /missing required variable/,
    );
    expect(out).toEqual([]);
  });

  it("does not prompt when stdin is not a terminal", () => {
    const r = spawnSync(process.execPath, ["src/cli.ts", "render", "grok-imagine/mood-product"], {
      input: "",
      encoding: "utf8",
      timeout: 20000,
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/missing required variable/);
    expect(r.stdout).toBe("");
  });
});
