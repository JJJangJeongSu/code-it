import { ButtonIcon } from "./button-icons";
import { ICON_BUTTON_TOKENS } from "./button.tokens";
import styles from "./button.module.css";
import type { IconButtonProps } from "./button.types";

export function IconButton({
  variant,
  ariaLabel,
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  const token = ICON_BUTTON_TOKENS[variant];

  return (
    <button
      {...rest}
      type={type}
      aria-label={ariaLabel ?? token.ariaLabel}
      className={`${styles.iconButton} ${className ?? ""}`.trim()}
      data-variant={variant}
    >
      <span
        className={styles.iconButtonFace}
        style={{ background: token.background }}
        aria-hidden="true"
      />
      <span className={styles.iconButtonContent}>
        <ButtonIcon
          kind={variant}
          color={token.iconColor}
          size="lg"
          className={styles.icon}
        />
      </span>
    </button>
  );
}
