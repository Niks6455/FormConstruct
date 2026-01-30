import { useFormBuilderStore } from "../../../model/store/formBuilder.store";
import { SectionTitle, Label, Input } from "../../../../../shared/ui";
import { DraggableFieldItem } from "../../molecules/DraggableFieldItem/DraggableFieldItem";
import type { FieldType } from "../../../model/types/schema";
import styles from "./Sidebar.module.scss";

const FIELD_ORDER: FieldType[] = [
  "input",
  "password",
  "textarea",
  "masked",
  "select",
  "number",
  "date",
  "range",
  "file",
  "checkbox",
  "radio",
];

export function Sidebar() {
  const schema = useFormBuilderStore((s) => s.schema);
  const setSchema = useFormBuilderStore((s) => s.setSchema);

  const patchMeta = (patch: Partial<typeof schema.meta>) => {
    setSchema({ ...schema, meta: { ...schema.meta, ...patch } });
  };

  return (
    <aside className={styles.sidebar}>
      <SectionTitle>Fields</SectionTitle>
      {FIELD_ORDER.map((type) => (
        <DraggableFieldItem key={type} type={type} />
      ))}
      <div className={styles.meta}>
        <SectionTitle>Form meta</SectionTitle>
        <div className={styles.metaGroup}>
          <Label muted>Form name</Label>
          <Input
            className={styles.metaInput}
            value={schema.meta.name}
            onChange={(e) => patchMeta({ name: e.target.value })}
            placeholder="MyForm"
          />
        </div>
        <div className={styles.metaGroup}>
          <Label muted>Submit handler</Label>
          <Input
            className={styles.metaInput}
            value={schema.meta.submitHandlerName}
            onChange={(e) => patchMeta({ submitHandlerName: e.target.value })}
            placeholder="handleSubmit"
          />
        </div>
      </div>
    </aside>
  );
}
