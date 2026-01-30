import { useDraggable } from "@dnd-kit/core";
import type { FieldType } from "../../../model/types/schema";
import styles from "./DraggableFieldItem.module.scss";

const FIELD_LABELS: Record<FieldType, string> = {
  input: "Text",
  password: "Password",
  textarea: "Textarea",
  masked: "Masked",
  select: "Select",
  number: "Number",
  date: "Date",
  range: "Range",
  file: "File",
  checkbox: "Checkbox",
  radio: "Radio",
};

type DraggableFieldItemProps = {
  type: FieldType;
};

export function DraggableFieldItem({ type }: DraggableFieldItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `sidebar-${type}`,
    data: { type, source: "sidebar" as const },
  });

  return (
    <div
      ref={setNodeRef}
      className={`${styles.item} ${isDragging ? styles.item_dragging : ""}`}
      {...listeners}
      {...attributes}
    >
      {FIELD_LABELS[type]}
    </div>
  );
}
