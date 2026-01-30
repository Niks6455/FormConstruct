import type { LabelHTMLAttributes } from "react";
import styles from "./Label.module.scss";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  muted?: boolean;
};

export function Label({
  muted = false,
  className = "",
  ...props
}: LabelProps) {
  return (
    <label
      className={`${styles.label} ${muted ? styles.label_muted : ""} ${className}`.trim()}
      {...props}
    />
  );
}
