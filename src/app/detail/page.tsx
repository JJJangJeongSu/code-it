import { DetailContent, Gnb } from "@/components/ui";
import styles from "./page.module.css";

const DEFAULT_MEMO = "오메가 3, 프로폴리스, 아연 챙겨먹기";
const ACTIVE_MEMO =
  "내용이 최대로 늘어날 때 다음과 같이 보이며 내부 스크롤이 이루어집니다. 내용이 최대로 늘어날 때 다음과 같이 보이며 내부 스크롤이 이루어집니다. 내용이 최대로 늘어날 때 다음과 같이 보이며 내부 스크롤이 이루어집니다. 내용이 최대로 늘어날 때 다음과 같이 보이며 내부 스크롤이 이루어집니다. 내용이 최대로 늘어날 때 다음과 같이 보이며 내부 스크롤이 이루어집니다. 내용이 최대로 늘어날 때 다음과 같이 보이며 내부 스크롤이 이루어집니다.";

type DetailPageProps = {
  searchParams: Promise<{ mode?: string }>;
};

export default async function DetailPage({ searchParams }: DetailPageProps) {
  const params = await searchParams;
  const mode = params.mode === "default" ? "default" : "active";

  return (
    <main className={styles.page}>
      <div className={styles.frame}>
        <Gnb autoResponsive />
        <DetailContent
          title="비타민 챙겨 먹기"
          memo={mode === "default" ? DEFAULT_MEMO : ACTIVE_MEMO}
          checked
          mode={mode}
        />
      </div>
    </main>
  );
}
