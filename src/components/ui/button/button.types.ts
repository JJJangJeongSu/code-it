import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "add" | "delete" | "edit";
export type ButtonSize = "large" | "small";
export type ButtonVisualState = "default" | "active";

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
>;

type LargeButtonProps = {
  variant: ButtonVariant;
  size?: "large";
  state?: ButtonVisualState;
  label?: string;
} & NativeButtonProps;

type SmallButtonProps = {
  variant: "add";
  size: "small";
  state?: ButtonVisualState;
  label?: never;
} & NativeButtonProps;

export type ButtonProps = LargeButtonProps | SmallButtonProps;

export type IconButtonVariant = "plus" | "edit";

export type IconButtonProps = {
  variant: IconButtonVariant;
  ariaLabel?: string;
} & NativeButtonProps;
