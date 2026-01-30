import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "../../../../../shared/ui";
import type { FieldSchema, FieldType } from "../../../model/types/schema";
import styles from "./FieldCard.module.scss";

const FIELD_TYPE_LABELS: Record<FieldType, string> = {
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

type FieldCardProps = {
  field: FieldSchema;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
};

export function FieldCard({
  field,
  index,
  isSelected,
  onSelect,
  onRemove,
}: FieldCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    data: { id: field.id, index, source: "canvas" as const },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isSelected ? styles.card_selected : ""} ${isDragging ? styles.card_dragging : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <div {...listeners} {...attributes} className={styles.header}>
        <span className={styles.label}>{field.label || field.name}</span>
        <span className={styles.type}>{FIELD_TYPE_LABELS[field.type]}</span>
        <Button variant="danger" onClick={(e) => { e.stopPropagation(); onRemove(); }} aria-label="Remove field">
          Delete
        </Button>
      </div>
    </div>
  );
}
