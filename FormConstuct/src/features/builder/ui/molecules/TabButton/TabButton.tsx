import type { ButtonHTMLAttributes } from "react";
import styles from "./TabButton.module.scss";

type TabButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function TabButton({
  active = false,
  className = "",
  ...props
}: TabButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.tab} ${active ? styles.tab_active : ""} ${className}`.trim()}
      {...props}
    />
  );
}
