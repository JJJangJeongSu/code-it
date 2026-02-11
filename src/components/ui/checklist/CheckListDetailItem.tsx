import Image from "next/image";
import { FIGMA_IMAGE_ASSETS } from "@/components/ui/image";
import type { CheckListDetailItemProps } from "./checklist.types";
import styles from "./checklist.module.css";

export function CheckListDetailItem({
  label,
  checked,
  onCheckedChange,
  className,
  type = "button",
  ...rest
}: CheckListDetailItemProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`${styles.detailButton} ${className ?? ""}`.trim()}
      data-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      aria-pressed={checked}
    >
      <span className={styles.detailFace} aria-hidden="true" />
      <span className={styles.detailContent}>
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
        <span className={styles.detailLabel}>{label}</span>
      </span>
    </button>
  );
}
