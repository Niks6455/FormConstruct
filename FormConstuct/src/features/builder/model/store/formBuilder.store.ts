import { create } from "zustand";
import type { FormSchema, FieldSchema, FieldType } from "../types/schema";

const createDefaultSchema = (): FormSchema => ({
  meta: {
    name: "MyForm",
    submitHandlerName: "handleSubmit",
  },
  fields: [],
});

type FormBuilderState = {
  schema: FormSchema;
  selectedFieldId: string | null;
};

type FormBuilderActions = {
  addField: (type: FieldType) => void;
  updateField: (id: string, patch: Partial<FieldSchema>) => void;
  removeField: (id: string) => void;
  reorderFields: (fromIndex: number, toIndex: number) => void;
  selectField: (id: string | null) => void;
  setSchema: (schema: FormSchema) => void;
};

function generateId(): string {
  return crypto.randomUUID();
}

function createFieldByType(type: FieldType): FieldSchema {
  const base: FieldSchema = {
    id: generateId(),
    type,
    name: `${type}_${generateId().slice(0, 8)}`,
    label: type.charAt(0).toUpperCase() + type.slice(1),
    placeholder: "",
  };

  if (type === "select" || type === "radio") {
    base.options = [
      { value: "opt1", label: "Option 1" },
      { value: "opt2", label: "Option 2" },
    ];
  }

  if (type === "range") {
    base.ui = { ...base.ui, wrapperClass: "w-60" };
  }

  return base;
}

export const useFormBuilderStore = create<FormBuilderState & FormBuilderActions>(
  (set) => ({
    schema: createDefaultSchema(),
    selectedFieldId: null,

    addField: (type) =>
      set((state) => {
        const newField = createFieldByType(type);
        return {
          schema: {
            ...state.schema,
            fields: [...state.schema.fields, newField],
          },
          selectedFieldId: newField.id,
        };
      }),

    updateField: (id, patch) =>
      set((state) => ({
        schema: {
          ...state.schema,
          fields: state.schema.fields.map((f) =>
            f.id === id ? { ...f, ...patch } : f
          ),
        },
      })),

    removeField: (id) =>
      set((state) => ({
        schema: {
          ...state.schema,
          fields: state.schema.fields.filter((f) => f.id !== id),
        },
        selectedFieldId:
          state.selectedFieldId === id ? null : state.selectedFieldId,
      })),

    reorderFields: (fromIndex, toIndex) =>
      set((state) => {
        const fields = [...state.schema.fields];
        const [removed] = fields.splice(fromIndex, 1);
        fields.splice(toIndex, 0, removed);
        return {
          schema: { ...state.schema, fields },
        };
      }),

    selectField: (id) => set({ selectedFieldId: id }),

    setSchema: (schema) => set({ schema, selectedFieldId: null }),
  })
);
