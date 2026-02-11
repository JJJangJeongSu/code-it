import type { InputHTMLAttributes } from "react";

export type SearchVisualState = "default" | "typing" | "max";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "onChange" | "value"
>;

export type SearchInputProps = {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  maxLength?: number;
  width?: number | string;
  className?: string;
} & NativeInputProps;
