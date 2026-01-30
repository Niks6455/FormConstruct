import { Button } from "../../../../../shared/ui";
import styles from "./CodeBlock.module.scss";

type CodeBlockProps = {
  code: string;
  title?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy: () => void;
  copied?: boolean;
};

export function CodeBlock({
  code,
  title = "Generated React code",
  copyLabel = "Copy",
  copiedLabel = "Copied!",
  onCopy,
  copied = false,
}: CodeBlockProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <Button onClick={onCopy}>{copied ? copiedLabel : copyLabel}</Button>
      </div>
      <pre className={styles.block}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
