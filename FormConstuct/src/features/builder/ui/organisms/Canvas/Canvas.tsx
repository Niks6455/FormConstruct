import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useFormBuilderStore } from "../../../model/store/formBuilder.store";
import { FieldCard, DropZoneEmpty } from "../../molecules";
import styles from "./Canvas.module.scss";

function DropZone() {
  const { schema } = useFormBuilderStore();
  const { setNodeRef, isOver } = useDroppable({ id: "canvas-drop" });
  const { removeField, selectField, selectedFieldId } = useFormBuilderStore();

  return (
    <div
      ref={setNodeRef}
      className={`${styles.dropZone} ${isOver ? styles.dropZone_dragOver : ""}`}
    >
      <SortableContext
        items={schema.fields.map((f) => f.id)}
        strategy={verticalListSortingStrategy}
      >
        {schema.fields.length === 0 ? (
          <DropZoneEmpty />
        ) : (
          schema.fields.map((field, index) => (
            <FieldCard
              key={field.id}
              field={field}
              index={index}
              isSelected={selectedFieldId === field.id}
              onSelect={() => selectField(field.id)}
              onRemove={() => removeField(field.id)}
            />
          ))
        )}
      </SortableContext>
    </div>
  );
}

export function Canvas() {
  return (
    <main className={styles.canvas}>
      <DropZone />
    </main>
  );
}
