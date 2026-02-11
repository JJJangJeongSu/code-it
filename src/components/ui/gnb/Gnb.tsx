import Link from "next/link";
import { BrandMark } from "@/components/ui/image";
import { GNB_WIDTH } from "./gnb.tokens";
import type { GnbProps, GnbSize } from "./gnb.types";
import styles from "./gnb.module.css";

function Variant({ size, className }: { size: GnbSize; className?: string }) {
  const logo =
    size === "large" ? (
      <span className={styles.logoLarge}>
        <Link href="/" aria-label="홈으로 이동" className={styles.logoLink}>
          <BrandMark size="large" />
        </Link>
      </span>
    ) : size === "medium" ? (
      <span className={styles.logoMedium}>
        <Link href="/" aria-label="홈으로 이동" className={styles.logoLink}>
          <BrandMark size="large" />
        </Link>
      </span>
    ) : (
      <span className={styles.logoSmall}>
        <Link href="/" aria-label="홈으로 이동" className={styles.logoLink}>
          <BrandMark size="small" />
        </Link>
      </span>
    );

  return (
    <nav
      className={`${styles.root} ${className ?? ""}`.trim()}
      style={{ width: size === "large" ? "100%" : GNB_WIDTH[size] }}
      aria-label="Global Navigation"
    >
      <div className={styles.inner}>{logo}</div>
    </nav>
  );
}

export function Gnb({ size, autoResponsive = true, className }: GnbProps) {
  if (size) {
    const fixedClass =
      size === "large"
        ? styles.fixedLarge
        : size === "medium"
          ? styles.fixedMedium
          : styles.fixedSmall;
    return <Variant size={size} className={`${fixedClass} ${className ?? ""}`.trim()} />;
  }

  if (!autoResponsive) {
    return <Variant size="large" className={className} />;
  }

  return (
    <>
      <Variant size="large" className={`${styles.autoLarge} ${className ?? ""}`.trim()} />
      <Variant size="medium" className={`${styles.autoMedium} ${className ?? ""}`.trim()} />
      <Variant size="small" className={`${styles.autoSmall} ${className ?? ""}`.trim()} />
    </>
  );
}
