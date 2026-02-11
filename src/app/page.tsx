"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  CheckListItem,
  DoneEmptyIllustration,
  Gnb,
  SearchInput,
  TodoEmptyIllustration,
} from "@/components/ui";
import { createTodoItem, getTodoItems, updateTodoItem } from "@/lib/api/todo";
import styles from "./page.module.css";

type TodoItem = {
  id: number;
  text: string;
  checked: boolean;
};

export default function Home() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const canAdd = inputValue.trim().length > 0 && !isSubmitting;

  const sortedTodo = useMemo(() => items.filter((item) => !item.checked), [items]);
  const sortedDone = useMemo(() => items.filter((item) => item.checked), [items]);

  useEffect(() => {
    void loadItems();
  }, []);

  async function loadItems() {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const response = await getTodoItems({ pageSize: 100 });
      setItems(
        response.map((item) => ({
          id: item.id,
          text: item.name,
          checked: item.isCompleted,
        })),
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAdd() {
    const trimmed = inputValue.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const created = await createTodoItem({ name: trimmed });
      setItems((prev) => [
        {
          id: created.id,
          text: created.name,
          checked: created.isCompleted,
        },
        ...prev,
      ]);
      setInputValue("");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "항목 추가에 실패했습니다.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function toggleItem(itemId: number, checked: boolean) {
    const previous = items;
    setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, checked } : item)));

    try {
      await updateTodoItem(itemId, { isCompleted: checked });
    } catch (error) {
      setItems(previous);
      setErrorMessage(error instanceof Error ? error.message : "상태 변경에 실패했습니다.");
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.frame}>
        <Gnb autoResponsive />

        <section className={styles.content}>
          <div className={styles.topRow}>
            <SearchInput value={inputValue} onChange={setInputValue} className={styles.search} />

            <Button
              variant="add"
              size="large"
              state={canAdd ? "active" : "default"}
              onClick={handleAdd}
              className={styles.addDesktop}
              aria-label="추가하기"
              disabled={!canAdd}
            />

            <Button
              variant="add"
              size="small"
              state={canAdd ? "active" : "default"}
              onClick={handleAdd}
              className={styles.addMobile}
              aria-label="추가하기"
              disabled={!canAdd}
            />
          </div>

          {errorMessage ? <p className={styles.errorMessage}>{errorMessage}</p> : null}

          <div className={styles.columns}>
            <section className={styles.column}>
              <span className={`${styles.badge} ${styles.todoBadge}`}>TO DO</span>

              {isLoading ? (
                <div className={styles.loadingMessage}>불러오는 중...</div>
              ) : sortedTodo.length === 0 ? (
                <div className={styles.emptyWrap}>
                  <TodoEmptyIllustration mobile={false} />
                </div>
              ) : (
                <div className={styles.list}>
                  {sortedTodo.map((item) => (
                    <CheckListItem
                      key={item.id}
                      label={item.text}
                      checked={false}
                      onCheckedChange={(nextChecked) => toggleItem(item.id, nextChecked)}
                      onItemClick={() => router.push(`/detail/${item.id}`)}
                      className={styles.listItem}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className={styles.column}>
              <span className={`${styles.badge} ${styles.doneBadge}`}>DONE</span>

              {isLoading ? (
                <div className={styles.loadingMessage}>불러오는 중...</div>
              ) : sortedDone.length === 0 ? (
                <div className={styles.emptyWrap}>
                  <DoneEmptyIllustration mobile={false} />
                </div>
              ) : (
                <div className={styles.list}>
                  {sortedDone.map((item) => (
                    <CheckListItem
                      key={item.id}
                      label={item.text}
                      checked
                      onCheckedChange={(nextChecked) => toggleItem(item.id, nextChecked)}
                      onItemClick={() => router.push(`/detail/${item.id}`)}
                      className={styles.listItem}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
