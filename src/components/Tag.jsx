import { SHOW_PLACEHOLDER_TAGS } from "../config.js";
// Small marker for content that still needs to be confirmed with the gym.
export default function Tag() {
  if (!SHOW_PLACEHOLDER_TAGS) return null;
  return <span className="ml-2 border border-brass/60 px-1.5 py-0.5 text-[11px] font-semibold text-brass align-middle">Placeholder</span>;
}
