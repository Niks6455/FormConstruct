import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

type Variant = "default" | "danger" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({
  variant = "default",
  className = "",
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "danger"
      ? styles.button_danger
      : variant === "ghost"
        ? styles.button_ghost
        : "";
  return (
    <button
      type="button"
      className={`${styles.button} ${variantClass} ${className}`.trim()}
      {...props}
    />
  );
}
