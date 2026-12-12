import type { Reference } from "./ai-docs";

// Inject only the component facts needed to render docs, never the full registry.
declare const __DOLINGO_REFERENCE__: Reference;
export const reference = __DOLINGO_REFERENCE__;
