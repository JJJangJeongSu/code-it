import { BUTTON_LABELS, BUTTON_SIZE_TOKENS, BUTTON_VARIANT_TOKENS } from "./button.tokens";
import { ButtonIcon } from "./button-icons";
import styles from "./button.module.css";
import type { ButtonProps, ButtonVariant } from "./button.types";

function getVariantIcon(variant: ButtonVariant) {
  if (variant === "delete") {
    return "x";
  }

  if (variant === "edit") {
    return "check";
  }

  return "plus";
}

export function Button({
  variant,
  size = "large",
  state = "default",
  label,
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  const visualToken = BUTTON_VARIANT_TOKENS[variant][state];
  const resolvedLabel = label ?? BUTTON_LABELS[variant];
  const sizeToken = BUTTON_SIZE_TOKENS[size];
  const icon = getVariantIcon(variant);
  const showLabel = size === "large";

  return (
    <button
      {...rest}
      type={type}
      className={`${styles.button} ${size === "small" ? styles.small : ""} ${className ?? ""}`.trim()}
      style={{ width: sizeToken.width, height: sizeToken.height }}
      data-variant={variant}
      data-size={size}
      data-state={state}
    >
      <span className={styles.shadowLayer} aria-hidden="true" />
      <span
        className={styles.faceLayer}
        style={{ background: visualToken.background }}
        aria-hidden="true"
      />
      <span className={styles.content} style={{ color: visualToken.text }}>
        <ButtonIcon
          kind={icon}
          color={visualToken.icon}
          size="md"
          className={`${styles.icon} ${icon === "x" ? styles.iconX : ""}`.trim()}
        />
        {showLabel ? <span>{resolvedLabel}</span> : null}
      </span>
    </button>
  );
}
