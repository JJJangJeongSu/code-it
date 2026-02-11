/* eslint-disable @next/next/no-img-element */
"use client";

import { useId, useMemo, useRef } from "react";
import Image from "next/image";
import { Button, IconButton } from "@/components/ui/button";
import { CheckListDetailItem } from "@/components/ui/checklist";
import { FIGMA_IMAGE_ASSETS } from "@/components/ui/image";
import styles from "./detail-content.module.css";

type DetailMode = "default" | "active";

export type DetailContentProps = {
  title: string;
  memo: string;
  mode?: DetailMode;
  checked?: boolean;
  imageSrc?: string | null;
  disabled?: boolean;
  message?: string | null;
  onCheckedChange?: (checked: boolean) => void;
  onEditComplete?: () => void;
  onDelete?: () => void;
  onImageUpload?: (file: File) => void;
};

export function DetailContent({
  title,
  memo,
  mode,
  checked = true,
  imageSrc,
  disabled = false,
  message,
  onCheckedChange,
  onEditComplete,
  onDelete,
  onImageUpload,
}: DetailContentProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resolvedMode = useMemo<DetailMode>(() => {
    if (mode) return mode;
    return imageSrc ? "active" : "default";
  }, [mode, imageSrc]);
  const isActive = resolvedMode === "active";

  return (
    <section className={styles.section}>
      <CheckListDetailItem
        label={title}
        checked={checked}
        className={styles.checkItem}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
      />

      <div className={styles.content}>
        <div className={styles.mediaCard}>
          {imageSrc ? (
            <img src={imageSrc} alt="업로드 이미지" className={styles.mediaImage} />
          ) : (
            <Image
              src={FIGMA_IMAGE_ASSETS.detailImagePlaceholder}
              alt="이미지 없음"
              width={64}
              height={64}
              className={styles.placeholder}
            />
          )}

          <IconButton
            variant={isActive ? "edit" : "plus"}
            ariaLabel={isActive ? "이미지 수정" : "이미지 추가"}
            className={styles.editFab}
            disabled={disabled || !onImageUpload}
            onClick={() => fileInputRef.current?.click()}
          />
          <input
            ref={fileInputRef}
            id={inputId}
            type="file"
            accept="image/*"
            className={styles.fileInput}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file || !onImageUpload) return;
              onImageUpload(file);
              event.currentTarget.value = "";
            }}
          />
        </div>

        <article className={`${styles.memoCard} ${isActive ? styles.memoCardActive : styles.memoCardDefault}`}>
          <h2 className={styles.memoTitle}>Memo</h2>
          <p className={`${styles.memoBody} ${isActive ? styles.memoBodyActive : styles.memoBodyDefault}`}>
            {memo}
          </p>
        </article>

        <div className={styles.actions}>
          <Button
            variant="edit"
            state={isActive ? "active" : "default"}
            onClick={onEditComplete}
            disabled={disabled || !onEditComplete}
          />
          <Button variant="delete" onClick={onDelete} disabled={disabled || !onDelete} />
        </div>

        {message ? <p className={styles.message}>{message}</p> : null}
      </div>
    </section>
  );
}
