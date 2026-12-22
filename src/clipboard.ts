import { spawnSync } from "node:child_process";

export interface ClipboardTool {
  command: string;
  args: string[];
}

const PBCOPY: ClipboardTool = { command: "pbcopy", args: [] };
const CLIP: ClipboardTool = { command: "clip", args: [] };
const WL_COPY: ClipboardTool = { command: "wl-copy", args: [] };
const XCLIP: ClipboardTool = { command: "xclip", args: ["-selection", "clipboard"] };

/**
 * Clipboard tools to try on `platform`, in order. Each one reads the text from stdin.
 * On Linux, `wl-copy` goes first when a Wayland session is running (WAYLAND_DISPLAY is set), otherwise `xclip` does.
 */
export function clipboardTools(platform: NodeJS.Platform, env: NodeJS.ProcessEnv = process.env): ClipboardTool[] {
  switch (platform) {
    case "darwin":
      return [PBCOPY];
    case "win32":
      return [CLIP];
    case "linux":
      return env.WAYLAND_DISPLAY ? [WL_COPY, XCLIP] : [XCLIP, WL_COPY];
    default:
      return [];
  }
}

/** Runs a tool with `text` on stdin. Returns false when it is missing or fails. */
export type RunTool = (tool: ClipboardTool, text: string) => boolean;

const runTool: RunTool = (tool, text) => {
  const r = spawnSync(tool.command, tool.args, { input: text, stdio: ["pipe", "ignore", "ignore"] });
  return !r.error && r.status === 0;
};

/** Copies `text` with the first tool that works. Returns false when none does. */
export function copyToClipboard(
  text: string,
  platform: NodeJS.Platform = process.platform,
  run: RunTool = runTool,
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return clipboardTools(platform, env).some((tool) => run(tool, text));
}
