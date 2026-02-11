import type { SearchVisualState } from "./search.types";

export const SEARCH_DEFAULT_PLACEHOLDER = "할 일을 입력해주세요";
export const SEARCH_DEFAULT_WIDTH = 1000;
export const SEARCH_DEFAULT_MAX_LENGTH = 80;

export const SEARCH_VISUAL_TOKENS: Record<
  SearchVisualState,
  { textColor: string; placeholderColor: string }
> = {
  default: {
    textColor: "var(--slate-500)",
    placeholderColor: "var(--slate-500)",
  },
  typing: {
    textColor: "var(--slate-900)",
    placeholderColor: "var(--slate-500)",
  },
  max: {
    textColor: "var(--slate-900)",
    placeholderColor: "var(--slate-500)",
  },
};
