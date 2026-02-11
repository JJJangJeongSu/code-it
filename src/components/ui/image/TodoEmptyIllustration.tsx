import Image from "next/image";
import { FIGMA_IMAGE_ASSETS } from "./image-assets";
import styles from "./empty-illustration.module.css";

type TodoEmptyIllustrationProps = {
  mobile?: boolean;
};

export function TodoEmptyIllustration({ mobile = false }: TodoEmptyIllustrationProps) {
  return (
    <div className={styles.root}>
      <Image
        src={FIGMA_IMAGE_ASSETS.emptyTodo}
        alt=""
        width={mobile ? 120 : 182}
        height={mobile ? 90 : 136}
        className={styles.image}
      />
      <p className={styles.text}>할 일이 없어요.{`\n`}TODO를 새롭게 추가해주세요!</p>
    </div>
  );
}
