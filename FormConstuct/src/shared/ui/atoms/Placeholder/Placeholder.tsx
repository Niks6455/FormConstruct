import styles from "./Placeholder.module.scss";

type PlaceholderProps = {
  children: React.ReactNode;
  className?: string;
};

export function Placeholder({ children, className = "" }: PlaceholderProps) {
  return (
    <div className={`${styles.placeholder} ${className}`.trim()}>
      {children}
    </div>
  );
}
