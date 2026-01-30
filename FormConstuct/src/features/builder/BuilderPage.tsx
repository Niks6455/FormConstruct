import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  pointerWithin,
} from "@dnd-kit/core";
import { useFormBuilderStore } from "./model/store/formBuilder.store";
import type { FieldType } from "./model/types/schema";
import { BuilderLayout, BuilderTabs } from "./ui/organisms";

export function BuilderPage() {
  const { schema, addField, reorderFields } = useFormBuilderStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (activeData?.source === "sidebar") {
      const type = activeData.type as FieldType;
      addField(type);
      if (overData?.source === "canvas" && over.id !== "canvas-drop") {
        const toIndex = overData.index as number;
        const newFieldIndex = schema.fields.length;
        reorderFields(newFieldIndex, toIndex);
      }
      return;
    }

    if (activeData?.source === "canvas" && overData?.source === "canvas") {
      const fromIndex = activeData.index as number;
      const toIndex = overData.index as number;
      if (fromIndex !== toIndex) reorderFields(fromIndex, toIndex);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={handleDragEnd}
      collisionDetection={pointerWithin}
    >
      <BuilderLayout>
        <BuilderTabs />
      </BuilderLayout>
    </DndContext>
  );
}
