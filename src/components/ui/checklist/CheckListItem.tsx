import Image from "next/image";
import { FIGMA_IMAGE_ASSETS } from "@/components/ui/image";
import type { CheckListItemProps } from "./checklist.types";
import styles from "./checklist.module.css";

export function CheckListItem({
  label,
  checked,
  onCheckedChange,
  onItemClick,
  className,
  type = "button",
  ...rest
}: CheckListItemProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`${styles.itemButton} ${className ?? ""}`.trim()}
      data-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      aria-pressed={checked}
    >
      <span className={styles.itemFace} aria-hidden="true" />
      <span className={styles.itemContent}>
        <span style={{ display: "inline-flex", height: 32, position: "relative", width: 32 }}>
          <Image
            src={checked ? FIGMA_IMAGE_ASSETS.checkCircleActive : FIGMA_IMAGE_ASSETS.checkCircleDefault}
            alt=""
            width={32}
            height={32}
            className={styles.checkIcon}
          />
          {checked ? (
            <Image
              src={FIGMA_IMAGE_ASSETS.checkMark}
              alt=""
              width={16}
              height={10}
              style={{ left: 8, position: "absolute", top: 12 }}
            />
          ) : null}
        </span>
        <span
          className={`${styles.itemLabel} ${onItemClick ? styles.itemLabelLink : ""}`.trim()}
          role={onItemClick ? "link" : undefined}
          tabIndex={onItemClick ? 0 : undefined}
          onClick={(event) => {
            event.stopPropagation();
            onItemClick?.();
          }}
          onKeyDown={(event) => {
            if (!onItemClick) return;
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onItemClick();
            }
          }}
        >
          {label}
        </span>
      </span>
    </button>
  );
}
