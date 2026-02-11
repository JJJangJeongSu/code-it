import {
  SEARCH_DEFAULT_MAX_LENGTH,
  SEARCH_DEFAULT_PLACEHOLDER,
  SEARCH_DEFAULT_WIDTH,
  SEARCH_VISUAL_TOKENS,
} from "./search.tokens";
import type { SearchInputProps, SearchVisualState } from "./search.types";
import styles from "./search.module.css";

function resolveVisualState(value: string, maxLength: number): SearchVisualState {
  if (value.length === 0) {
    return "default";
  }

  if (value.length >= maxLength) {
    return "max";
  }

  return "typing";
}

export function SearchInput({
  value,
  onChange,
  placeholder = SEARCH_DEFAULT_PLACEHOLDER,
  maxLength = SEARCH_DEFAULT_MAX_LENGTH,
  width = SEARCH_DEFAULT_WIDTH,
  className,
  disabled,
  ...rest
}: SearchInputProps) {
  const visualState = resolveVisualState(value, maxLength);
  const visualToken = SEARCH_VISUAL_TOKENS[visualState];

  return (
    <div
      className={`${styles.root} ${className ?? ""}`.trim()}
      style={{ width }}
      data-state={visualState}
    >
      <span className={styles.shadowLayer} aria-hidden="true" />
      <span className={styles.faceLayer} aria-hidden="true" />
      <input
        {...rest}
        disabled={disabled}
        maxLength={maxLength}
        className={styles.input}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        style={{
          color: value.length === 0 ? visualToken.placeholderColor : visualToken.textColor,
        }}
      />
    </div>
  );
}
