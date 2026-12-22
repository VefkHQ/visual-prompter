/**
 * Supported models. Facts are dated; see research/models.md before relying on them.
 */
export type PromptFormat = "json" | "prose";

export interface ModelInfo {
  /** Folder name under prompts/ and the `model` field of a template. */
  id: string;
  name: string;
  vendor: string;
  kind: "image" | "video";
  /** The format this model's templates are written in by default. */
  defaultFormat: PromptFormat;
  /** Soft word limits for prose output. A warning is raised outside this range. */
  wordRange?: [number, number];
  /** Maximum number of reference images the model accepts, if known. */
  maxReferences?: number;
  notes: string;
}

export const MODELS: readonly ModelInfo[] = [
  {
    id: "nano-banana-pro",
    name: "Nano Banana Pro",
    vendor: "Google",
    kind: "image",
    defaultFormat: "json",
    maxReferences: 14,
    notes: "Best for text, logos on material, print macro, packaging and out-of-home. 1K/2K/4K output.",
  },
  {
    id: "nano-banana-2-1",
    name: "Nano Banana 2.1",
    vendor: "Google",
    kind: "image",
    defaultFormat: "json",
    maxReferences: 14,
    notes: "Fast scenes, gradients, devices and batches. Small text blurs at 1K; use 2K or more.",
  },
  {
    id: "higgsfield-soul",
    name: "Higgsfield Soul / Soul Cinema",
    vendor: "Higgsfield",
    kind: "image",
    defaultFormat: "prose",
    wordRange: [25, 90],
    notes: "People and apparel on body, with a Soul ID character. Camera and colour are set in the UI.",
  },
  {
    id: "higgsfield-cinema-studio",
    name: "Higgsfield Cinema Studio",
    vendor: "Higgsfield",
    kind: "image",
    defaultFormat: "prose",
    wordRange: [25, 90],
    notes: "Environments and stills with mood. Body, lens and aperture are UI settings, not prompt text.",
  },
  {
    id: "gpt-image",
    name: "GPT Image 2.5",
    vendor: "OpenAI",
    kind: "image",
    defaultFormat: "prose",
    notes: "Typography-dense posters and precise local edits. Sunburst for edits, Flare for speed.",
  },
  {
    id: "grok-imagine",
    name: "Grok Imagine",
    vendor: "xAI",
    kind: "image",
    defaultFormat: "prose",
    wordRange: [50, 120],
    maxReferences: 5,
    notes: "Mood, texture and alternative scenes. 4–6 sentences, positive phrasing only.",
  },
];

export function getModel(id: string): ModelInfo | undefined {
  return MODELS.find((m) => m.id === id);
}
