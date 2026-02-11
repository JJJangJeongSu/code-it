import type { ButtonHTMLAttributes } from "react";

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange">;

export type CheckListBaseProps = {
  label: string;
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  onItemClick?: () => void;
  className?: string;
} & NativeButtonProps;

export type CheckListItemProps = CheckListBaseProps;
export type CheckListDetailItemProps = CheckListBaseProps;
