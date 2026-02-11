"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DetailContent, Gnb } from "@/components/ui";
import {
  deleteTodoItem,
  getTodoItem,
  updateTodoItem,
  uploadTodoImage,
  type TodoItem,
} from "@/lib/api/todo";
import styles from "../page.module.css";

const DEFAULT_MEMO = "오메가 3, 프로폴리스, 아연 챙겨먹기";

type DetailPageClientProps = {
  itemId: number | null;
};

export function DetailPageClient({ itemId }: DetailPageClientProps) {
  const router = useRouter();
  const [item, setItem] = useState<TodoItem | null>(null);
  const [checked, setChecked] = useState(true);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!itemId) {
      setMessage("잘못된 상세 경로입니다.");
      setIsLoading(false);
      return;
    }

    void loadItem(itemId);
  }, [itemId]);

  async function loadItem(id: number) {
    setIsLoading(true);
    setMessage(null);
    try {
      const data = await getTodoItem(id);
      setItem(data);
      setChecked(data.isCompleted);
      setImageUrl(data.imageUrl);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "상세 정보를 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleEditComplete() {
    if (!item || !itemId) return;

    setIsMutating(true);
    setMessage(null);
    try {
      const updated = await updateTodoItem(itemId, {
        name: item.name,
        memo: item.memo ?? "",
        imageUrl: imageUrl ?? "",
        isCompleted: checked,
      });
      setItem(updated);
      setChecked(updated.isCompleted);
      setImageUrl(updated.imageUrl);
      setMessage("수정이 완료되었습니다.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "수정에 실패했습니다.");
    } finally {
      setIsMutating(false);
    }
  }

  async function handleDelete() {
    if (!itemId) return;

    setIsMutating(true);
    setMessage(null);
    try {
      await deleteTodoItem(itemId);
      router.push("/");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "삭제에 실패했습니다.");
      setIsMutating(false);
    }
  }

  async function handleImageUpload(file: File) {
    if (!itemId) return;
    if (file.size > 5 * 1024 * 1024) {
      setMessage("이미지는 5MB 이하만 업로드할 수 있습니다.");
      return;
    }

    setIsMutating(true);
    setMessage(null);
    try {
      const uploaded = await uploadTodoImage(file);
      setImageUrl(uploaded.url);
      setMessage("이미지가 업로드되었습니다. 수정 완료를 눌러 저장하세요.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "이미지 업로드에 실패했습니다.");
    } finally {
      setIsMutating(false);
    }
  }

  if (isLoading) {
    return (
      <main className={styles.page}>
        <div className={styles.frame}>
          <Gnb autoResponsive />
          <div style={{ margin: "24px auto", maxWidth: 1200, textAlign: "center" }}>불러오는 중...</div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.frame}>
        <Gnb autoResponsive />
        <DetailContent
          title={item?.name ?? "상세 항목"}
          memo={item?.memo || DEFAULT_MEMO}
          checked={checked}
          imageSrc={imageUrl}
          onCheckedChange={setChecked}
          onEditComplete={handleEditComplete}
          onDelete={handleDelete}
          onImageUpload={handleImageUpload}
          disabled={isMutating}
          message={message}
        />
      </div>
    </main>
  );
}

