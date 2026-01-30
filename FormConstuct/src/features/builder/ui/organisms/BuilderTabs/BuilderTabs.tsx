import { useState } from "react";
import { useFormBuilderStore } from "../../../model/store/formBuilder.store";
import { generateFormCode } from "../../../lib/generateFormCode";
import { TabButton, CodeBlock } from "../../molecules";
import { Canvas } from "../Canvas/Canvas";
import { Preview } from "../Preview/Preview";
import styles from "./BuilderTabs.module.scss";

type TabId = "builder" | "code";

export function BuilderTabs() {
  const { schema } = useFormBuilderStore();
  const [activeTab, setActiveTab] = useState<TabId>("builder");
  const [codeCopied, setCodeCopied] = useState(false);

  const code = generateFormCode(schema);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <>
      <div className={styles.tabs}>
        <TabButton
          active={activeTab === "builder"}
          onClick={() => setActiveTab("builder")}
        >
          Builder
        </TabButton>
        <TabButton
          active={activeTab === "code"}
          onClick={() => setActiveTab("code")}
        >
          Code
        </TabButton>
      </div>

      <div className={styles.content}>
        {activeTab === "builder" && (
          <div className={styles.splitView}>
            <div className={styles.canvasPane}>
              <Canvas />
            </div>
            <div className={styles.previewPane}>
              <Preview schema={schema} />
            </div>
          </div>
        )}

        {activeTab === "code" && (
          <div className={styles.codeWrap}>
            <CodeBlock
              code={code}
              onCopy={copyCode}
              copied={codeCopied}
              copiedLabel="Copied!"
            />
          </div>
        )}
      </div>
    </>
  );
}
