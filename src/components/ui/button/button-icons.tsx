/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

type ButtonIconKind = "plus" | "check" | "x" | "edit";
type ButtonIconSize = "md" | "lg";

type ButtonIconProps = {
  kind: ButtonIconKind;
  color: string;
  size?: ButtonIconSize;
  className?: string;
};

const PLUS_DARK = "http://localhost:3845/assets/e9b1cad74430a10410df30b4eea56cf6d47e2316.svg";
const PLUS_LIGHT = "http://localhost:3845/assets/84edd48a62fd369d13c2d1022324b5552da477bd.svg";
const PLUS_ICON_BUTTON = "http://localhost:3845/assets/a1547cd72af20e4e6e3244826bc67d5ba3b07680.svg";
const CHECK = "http://localhost:3845/assets/86872e39d9060261ca643dbc39795786d1632910.svg";
const X_1 = "http://localhost:3845/assets/4ec45244eab83f8b0853f60da7d802be077f359b.svg";
const X_2 = "http://localhost:3845/assets/bf7745447518de2455d52638e1e41ca83d6493bd.svg";
const EDIT = "http://localhost:3845/assets/49eb580ec5ece9077820ac5dbe52b2b0967fda24.svg";

function resolvePlusAsset(size: ButtonIconSize, color: string) {
  if (size === "lg") {
    return PLUS_ICON_BUTTON;
  }

  return color === "#ffffff" ? PLUS_LIGHT : PLUS_DARK;
}

export function ButtonIcon({
  kind,
  color,
  size = "md",
  className,
}: ButtonIconProps) {
  const iconSize = size === "lg" ? 24 : 16;
  const style = { color } as CSSProperties;

  if (kind === "x") {
    return (
      <span className={className} style={style} aria-hidden="true">
        <span style={{ display: "none" }}>{color}</span>
        <img src={X_1} alt="" width={8} height={8} />
        <img src={X_2} alt="" width={8} height={8} />
      </span>
    );
  }

  if (kind === "edit") {
    return (
      <span className={className} style={style} aria-hidden="true">
        <span style={{ display: "none" }}>{color}</span>
        <img src={EDIT} alt="" width={iconSize} height={iconSize} />
      </span>
    );
  }

  if (kind === "check") {
    return (
      <span className={className} style={style} aria-hidden="true">
        <span style={{ display: "none" }}>{color}</span>
        <img src={CHECK} alt="" width={12} height={8} />
      </span>
    );
  }

  return (
    <span className={className} style={style} aria-hidden="true">
      <span style={{ display: "none" }}>{color}</span>
      <img
        src={resolvePlusAsset(size, color)}
        alt=""
        width={size === "lg" ? 18 : 12}
        height={size === "lg" ? 18 : 12}
      />
    </span>
  );
}
