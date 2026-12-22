import { describe, expect, it } from "vitest";
import { run } from "../src/cli.ts";
import { clipboardTools, copyToClipboard, type ClipboardTool, type RunTool } from "../src/clipboard.ts";

// A fake `run` that records every attempt and only "succeeds" for the commands in `available`.
// Nothing here spawns a process, so the real clipboard is never touched.
function fake(available: string[]) {
  const tried: string[] = [];
  const texts: string[] = [];
  const runTool: RunTool = (tool: ClipboardTool, text: string) => {
    tried.push([tool.command, ...tool.args].join(" "));
    if (!available.includes(tool.command)) return false;
    texts.push(text);
    return true;
  };
  return { runTool, tried, texts };
}

describe("copyToClipboard", () => {
  it("uses pbcopy on macOS", () => {
    const f = fake(["pbcopy"]);
    expect(copyToClipboard("hi", "darwin", f.runTool, {})).toBe(true);
    expect(f.tried).toEqual(["pbcopy"]);
    expect(f.texts).toEqual(["hi"]);
  });

  it("uses clip on Windows", () => {
    const f = fake(["clip"]);
    expect(copyToClipboard("hi", "win32", f.runTool, {})).toBe(true);
    expect(f.tried).toEqual(["clip"]);
  });

  it("tries wl-copy first on Wayland", () => {
    const f = fake(["wl-copy", "xclip"]);
    expect(copyToClipboard("hi", "linux", f.runTool, { WAYLAND_DISPLAY: "wayland-0" })).toBe(true);
    expect(f.tried).toEqual(["wl-copy"]);
  });

  it("tries xclip -selection clipboard first without Wayland", () => {
    const f = fake(["wl-copy", "xclip"]);
    expect(copyToClipboard("hi", "linux", f.runTool, {})).toBe(true);
    expect(f.tried).toEqual(["xclip -selection clipboard"]);
  });

  it("falls back to xclip when wl-copy is missing", () => {
    const f = fake(["xclip"]);
    expect(copyToClipboard("hi", "linux", f.runTool, { WAYLAND_DISPLAY: "wayland-0" })).toBe(true);
    expect(f.tried).toEqual(["wl-copy", "xclip -selection clipboard"]);
    expect(f.texts).toEqual(["hi"]);
  });

  it("falls back to wl-copy when xclip is missing", () => {
    const f = fake(["wl-copy"]);
    expect(copyToClipboard("hi", "linux", f.runTool, {})).toBe(true);
    expect(f.tried).toEqual(["xclip -selection clipboard", "wl-copy"]);
  });

  it("returns false when no tool works", () => {
    const f = fake([]);
    expect(copyToClipboard("hi", "linux", f.runTool, {})).toBe(false);
    expect(f.tried).toHaveLength(2);
  });

  it("returns false on platforms without a known tool", () => {
    const f = fake(["pbcopy", "clip", "xclip"]);
    expect(copyToClipboard("hi", "freebsd", f.runTool, {})).toBe(false);
    expect(f.tried).toEqual([]);
    expect(clipboardTools("aix", {})).toEqual([]);
  });
});

describe("render --copy", () => {
  const args = ["render", "nano-banana-pro/edit-one-change", "--var", "element=wall", "--var", "new=plaster", "--copy"];

  it("copies the same text it prints", () => {
    const out: string[] = [];
    const err: string[] = [];
    const copied: string[] = [];
    const code = run(args, (s) => out.push(s), (s) => err.push(s), (t) => (copied.push(t), true));
    expect(code).toBe(0);
    expect(copied).toEqual([out.join("\n")]);
    expect(err.join("\n")).toContain("copied to clipboard");
  });

  it("prints a note and still exits 0 when nothing could copy", () => {
    const out: string[] = [];
    const err: string[] = [];
    const code = run(args, (s) => out.push(s), (s) => err.push(s), () => false);
    expect(code).toBe(0);
    expect(out.join("\n")).toContain("change only the wall to plaster");
    expect(err.join("\n")).toContain("no clipboard tool found");
  });
});
