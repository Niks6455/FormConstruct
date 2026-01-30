import type { HTMLAttributes } from "react";
import styles from "./SectionTitle.module.scss";

type SectionTitleProps = HTMLAttributes<HTMLHeadingElement>;

export function SectionTitle({
  className = "",
  ...props
}: SectionTitleProps) {
  return (
    <h2 className={`${styles.title} ${className}`.trim()} {...props} />
  );
}
