import { Label } from "../../atoms/Label/Label";
import { Input } from "../../atoms/Input/Input";
import styles from "./ColorField.module.scss";

function toHex(value: string): string {
  const v = value.trim();
  if (/^#[0-9A-Fa-f]{6}$/.test(v)) return v;
  if (/^#[0-9A-Fa-f]{3}$/.test(v))
    return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  return "#000000";
}

function isHex(value: string): boolean {
  return /^#[0-9A-Fa-f]{3,6}$/.test(value.trim());
}

type ColorFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function ColorField({
  label,
  value,
  onChange,
  placeholder = "#000000",
}: ColorFieldProps) {
  const hex = isHex(value) ? toHex(value) : "#000000";

  return (
    <div className={styles.group}>
      <Label>{label}</Label>
      <div className={styles.row}>
        <Input
          className={styles.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
        <input
          type="color"
          className={styles.colorPicker}
          value={hex}
          onChange={(e) => onChange(e.target.value)}
          title="Выбрать цвет"
        />
      </div>
    </div>
  );
}
