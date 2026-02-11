import Image from "next/image";
import { FIGMA_IMAGE_ASSETS } from "./image-assets";
import styles from "./brand-mark.module.css";

type BrandMarkProps = {
  size?: "large" | "small";
};

export function BrandMark({ size = "large" }: BrandMarkProps) {
  if (size === "small") {
    return (
      <span className={styles.brandSmall} aria-label="do it">
        <Image
          src={FIGMA_IMAGE_ASSETS.logoShape}
          alt=""
          width={43}
          height={18}
          className={styles.shapeSmall}
        />
      </span>
    );
  }

  return (
    <span className={styles.brandLarge} aria-label="do it">
      <Image
        src={FIGMA_IMAGE_ASSETS.logoShape}
        alt=""
        width={43}
        height={18}
        className={styles.shapeLarge}
      />
      <span className={styles.textWrap}>
        <span
          style={{
            color: "#6500c3",
            display: "inline-flex",
            fontFamily: '"HS산토끼체","NanumSquare",sans-serif',
            fontSize: 32,
            fontWeight: 400,
            lineHeight: "32px",
            transform: "rotate(-0.39deg)",
          }}
        >
          do it
        </span>
      </span>
      <Image
        src={FIGMA_IMAGE_ASSETS.logoTextTail}
        alt=""
        width={7}
        height={22}
        className={styles.tail}
      />
    </span>
  );
}
