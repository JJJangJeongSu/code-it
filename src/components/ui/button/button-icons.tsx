import type { CSSProperties } from "react";

type ButtonIconKind = "plus" | "check" | "x" | "edit";
type ButtonIconSize = "md" | "lg";

type ButtonIconProps = {
  kind: ButtonIconKind;
  color: string;
  size?: ButtonIconSize;
  className?: string;
};

function PlusIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5V19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M5 12H19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="M1 4L4.4 7L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 2L10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 2L2 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function EditIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 16.5V20H7.5L18.1 9.4L14.6 5.9L4 16.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13.8 6.7L17.3 10.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ButtonIcon({ kind, color, size = "md", className }: ButtonIconProps) {
  const iconSize = size === "lg" ? 18 : 12;
  const style = { color } as CSSProperties;

  if (kind === "x") {
    return (
      <span className={className} style={style} aria-hidden="true">
        <XIcon />
      </span>
    );
  }

  if (kind === "edit") {
    return (
      <span className={className} style={style} aria-hidden="true">
        <EditIcon size={size === "lg" ? 24 : 16} />
      </span>
    );
  }

  if (kind === "check") {
    return (
      <span className={className} style={style} aria-hidden="true">
        <CheckIcon />
      </span>
    );
  }

  return (
    <span className={className} style={style} aria-hidden="true">
      <PlusIcon size={iconSize} />
    </span>
  );
}
