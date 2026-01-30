import { useFormBuilderStore } from "../../../model/store/formBuilder.store";
import type { FieldSchema, FieldAppearance } from "../../../model/types/schema";
import {
  SectionTitle,
  Placeholder,
  FormField,
  FormFieldPair,
  OptionsList,
  ColorField,
  SizeField,
  Button,
} from "../../../../../shared/ui";
import styles from "./SettingsPanel.module.scss";

const APPEARANCE_KEYS: (keyof FieldAppearance)[] = [
  "width",
  "height",
  "minHeight",
  "maxWidth",
  "borderRadius",
  "backgroundColor",
  "color",
  "border",
  "padding",
  "fontSize",
  "inputHeight",
  "inputBackgroundColor",
  "inputBorder",
  "inputBorderRadius",
  "labelColor",
  "placeholderColor",
];

function isValidAppearance(obj: unknown): obj is FieldAppearance {
  return typeof obj === "object" && obj !== null && !Array.isArray(obj);
}

function pickAppearance(obj: Record<string, unknown>): FieldAppearance {
  const out: FieldAppearance = {};
  for (const key of APPEARANCE_KEYS) {
    const v = obj[key];
    if (typeof v === "string") out[key] = v;
  }
  return out;
}

const SIZE_KEYS: { key: keyof FieldAppearance; label: string }[] = [
  { key: "width", label: "Width" },
  { key: "height", label: "Height" },
  { key: "minHeight", label: "Min height" },
  { key: "maxWidth", label: "Max width" },
  { key: "borderRadius", label: "Border radius" },
  { key: "padding", label: "Padding" },
  { key: "fontSize", label: "Font size" },
  { key: "inputHeight", label: "Input height" },
  { key: "inputBorderRadius", label: "Input radius" },
];

const COLOR_KEYS: { key: keyof FieldAppearance; label: string }[] = [
  { key: "backgroundColor", label: "Background" },
  { key: "color", label: "Text color" },
  { key: "inputBackgroundColor", label: "Input background" },
  { key: "labelColor", label: "Label color" },
  { key: "placeholderColor", label: "Placeholder color" },
];

const TEXT_KEYS: { key: keyof FieldAppearance; label: string; placeholder: string }[] = [
  { key: "border", label: "Border", placeholder: "e.g. 1px solid #ddd" },
  { key: "inputBorder", label: "Input border", placeholder: "e.g. 1px solid #ccc" },
];

export function SettingsPanel() {
  const { schema, selectedFieldId, updateField } = useFormBuilderStore();
  const field = schema.fields.find((f) => f.id === selectedFieldId);

  if (!field) {
    return (
      <aside className={styles.panel}>
        <Placeholder>Select a field to edit</Placeholder>
      </aside>
    );
  }

  const patch = (patch: Partial<FieldSchema>) => updateField(field.id, patch);

  const patchAppearance = (key: keyof FieldAppearance, value: string) => {
    const next = { ...field.ui?.appearance, [key]: value || undefined };
    patch({ ui: { ...field.ui, appearance: next } });
  };

  const copyStyle = () => {
    const app = field.ui?.appearance;
    if (!app || Object.keys(app).length === 0) return;
    navigator.clipboard.writeText(JSON.stringify(app, null, 2));
  };

  const pasteStyle = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const parsed = JSON.parse(text) as unknown;
      if (!isValidAppearance(parsed)) return;
      const next = pickAppearance(parsed as Record<string, unknown>);
      if (Object.keys(next).length === 0) return;
      patch({ ui: { ...field.ui, appearance: { ...field.ui?.appearance, ...next } } });
    } catch {
      // ignore invalid clipboard
    }
  };

  return (
    <aside className={styles.panel}>
      <SectionTitle>Field settings</SectionTitle>
      <div className={styles.form}>
        <FormField
          label="Label"
          value={field.label ?? ""}
          onChange={(v) => patch({ label: v || undefined })}
          placeholder="Label"
        />
        <FormField
          label="Name (key)"
          value={field.name}
          onChange={(v) => patch({ name: v })}
          placeholder="fieldName"
        />
        <FormField
          label="Placeholder"
          value={field.placeholder ?? ""}
          onChange={(v) => patch({ placeholder: v || undefined })}
          placeholder="Placeholder"
        />
        <FormField
          label="Required message"
          value={field.required ?? ""}
          onChange={(v) => patch({ required: v || undefined })}
          placeholder="Required"
        />

        {(field.type === "input" ||
          field.type === "password" ||
          field.type === "textarea") && (
          <>
            <FormFieldPair
              label="Min length"
              valueA={String(field.minLength?.value ?? "")}
              valueB={field.minLength?.message ?? ""}
              onChangeA={(v) => {
                const n = v ? Number(v) : undefined;
                patch({
                  minLength:
                    n != null
                      ? { value: n, message: field.minLength?.message ?? "Too short" }
                      : undefined,
                });
              }}
              onChangeB={(v) =>
                patch({
                  minLength: field.minLength
                    ? { ...field.minLength, message: v }
                    : undefined,
                })
              }
              placeholderA="Min"
              placeholderB="Message"
              typeA="number"
            />
            <FormFieldPair
              label="Max length"
              valueA={String(field.maxLength?.value ?? "")}
              valueB={field.maxLength?.message ?? ""}
              onChangeA={(v) => {
                const n = v ? Number(v) : undefined;
                patch({
                  maxLength:
                    n != null
                      ? { value: n, message: field.maxLength?.message ?? "Too long" }
                      : undefined,
                });
              }}
              onChangeB={(v) =>
                patch({
                  maxLength: field.maxLength
                    ? { ...field.maxLength, message: v }
                    : undefined,
                })
              }
              placeholderA="Max"
              placeholderB="Message"
              typeA="number"
            />
          </>
        )}

        {field.type === "masked" && field.maska && (
          <>
            <FormField
              label="Mask format"
              value={field.maska.format}
              onChange={(v) =>
                patch({ maska: { ...field.maska!, format: v } })
              }
              placeholder="+7 (###) ###-##-##"
            />
            <FormField
              label="Mask char"
              value={field.maska.mask}
              onChange={(v) =>
                patch({ maska: { ...field.maska!, mask: v } })
              }
              placeholder="_"
            />
            <FormField
              label="Mask required message"
              value={field.maska.required ?? ""}
              onChange={(v) =>
                patch({
                  maska: { ...field.maska!, required: v || undefined },
                })
              }
            />
          </>
        )}

        {(field.type === "select" || field.type === "radio") && (
          <div className={styles.optionsList}>
            <OptionsList
              options={field.options ?? []}
              onChange={(opts) => patch({ options: opts })}
            />
          </div>
        )}

        <SectionTitle>Appearance</SectionTitle>
        <div className={styles.styleActions}>
          <Button
            type="button"
            onClick={copyStyle}
            disabled={!field.ui?.appearance || Object.keys(field.ui.appearance).length === 0}
          >
            Copy style
          </Button>
          <Button type="button" onClick={pasteStyle}>
            Paste style
          </Button>
        </div>
        <div className={styles.appearanceGrid}>
          <div className={styles.appearanceSection}>
            <span className={styles.appearanceSectionTitle}>Size</span>
            {SIZE_KEYS.map(({ key, label }) => (
              <SizeField
                key={key}
                label={label}
                value={field.ui?.appearance?.[key] ?? ""}
                onChange={(v) => patchAppearance(key, v)}
              />
            ))}
          </div>
          <div className={styles.appearanceSection}>
            <span className={styles.appearanceSectionTitle}>Colors</span>
            {COLOR_KEYS.map(({ key, label }) => (
              <ColorField
                key={key}
                label={label}
                value={field.ui?.appearance?.[key] ?? ""}
                onChange={(v) => patchAppearance(key, v)}
                placeholder="#000000"
              />
            ))}
          </div>
          <div className={styles.appearanceSection}>
            <span className={styles.appearanceSectionTitle}>Border (text)</span>
            {TEXT_KEYS.map(({ key, label, placeholder }) => (
              <FormField
                key={key}
                label={label}
                value={field.ui?.appearance?.[key] ?? ""}
                onChange={(v) => patchAppearance(key, v)}
                placeholder={placeholder}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
