import type {
  ButtonSize,
  ButtonVariant,
  ButtonVisualState,
  IconButtonVariant,
} from "./button.types";

export const BUTTON_LABELS: Record<ButtonVariant, string> = {
  add: "추가하기",
  delete: "삭제하기",
  edit: "수정 완료",
};

export const BUTTON_SIZE_TOKENS: Record<ButtonSize, { width: number; height: number }> = {
  large: { width: 168, height: 56 },
  small: { width: 56, height: 56 },
};

type VisualToken = {
  background: string;
  text: string;
  icon: string;
};

type VariantVisualToken = Record<ButtonVisualState, VisualToken>;

export const BUTTON_VARIANT_TOKENS: Record<ButtonVariant, VariantVisualToken> = {
  add: {
    default: {
      background: "var(--slate-200)",
      text: "var(--slate-900)",
      icon: "var(--slate-900)",
    },
    active: {
      background: "var(--violet-600)",
      text: "#ffffff",
      icon: "#ffffff",
    },
  },
  delete: {
    default: {
      background: "var(--rose-500)",
      text: "#ffffff",
      icon: "#ffffff",
    },
    active: {
      background: "var(--rose-500)",
      text: "#ffffff",
      icon: "#ffffff",
    },
  },
  edit: {
    default: {
      background: "var(--slate-200)",
      text: "var(--slate-900)",
      icon: "var(--slate-900)",
    },
    active: {
      background: "var(--lime-300)",
      text: "var(--slate-900)",
      icon: "var(--slate-900)",
    },
  },
};

export const ICON_BUTTON_TOKENS: Record<
  IconButtonVariant,
  { background: string; iconColor: string; ariaLabel: string }
> = {
  plus: {
    background: "var(--slate-200)",
    iconColor: "var(--slate-500)",
    ariaLabel: "추가",
  },
  edit: {
    background: "var(--slate-900)",
    iconColor: "#ffffff",
    ariaLabel: "수정",
  },
};
