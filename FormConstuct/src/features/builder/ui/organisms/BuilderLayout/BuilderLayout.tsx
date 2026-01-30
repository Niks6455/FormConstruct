import type { ReactNode } from "react";
import { Sidebar } from "../Sidebar/Sidebar";
import { SettingsPanel } from "../SettingsPanel/SettingsPanel";
import styles from "./BuilderLayout.module.scss";

type BuilderLayoutProps = {
  children: ReactNode;
};

export function BuilderLayout({ children }: BuilderLayoutProps) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>{children}</div>
      <SettingsPanel />
    </div>
  );
}
