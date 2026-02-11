import Image from "next/image";
import { FIGMA_IMAGE_ASSETS } from "./image-assets";
import styles from "./empty-illustration.module.css";

type DoneEmptyIllustrationProps = {
  mobile?: boolean;
};

export function DoneEmptyIllustration({ mobile = false }: DoneEmptyIllustrationProps) {
  return (
    <div className={styles.root}>
      <Image
        src={FIGMA_IMAGE_ASSETS.emptyDone}
        alt=""
        width={mobile ? 120 : 182}
        height={mobile ? 90 : 132}
        className={styles.image}
      />
      <p className={styles.text}>아직 다 한 일이 없어요.{`\n`}해야 할 일을 체크해보세요!</p>
    </div>
  );
}
