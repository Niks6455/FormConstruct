import { Label } from "../../atoms/Label/Label";
import { Input } from "../../atoms/Input/Input";
import styles from "./SizeField.module.scss";

const UNITS = ["px", "%", "em", "rem"] as const;

function parseSize(value: string): { num: string; unit: string } {
  const v = (value || "").trim();
  const match = v.match(/^(-?\d*\.?\d*)(px|%|em|rem)?$/);
  if (match) return { num: match[1] || "", unit: match[2] || "px" };
  return { num: "", unit: "px" };
}

function formatSize(num: string, unit: string): string {
  if (num === "" || num === "-") return "";
  return `${num}${unit}`;
}

type SizeFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SizeField({
  label,
  value,
  onChange,
  placeholder = "0",
}: SizeFieldProps) {
  const { num, unit } = parseSize(value);

  return (
    <div className={styles.group}>
      <Label>{label}</Label>
      <div className={styles.row}>
        <Input
          type="number"
          className={styles.numberInput}
          value={num}
          onChange={(e) =>
            onChange(formatSize(e.target.value, unit || "px"))
          }
          placeholder={placeholder}
        />
        <select
          className={styles.unitSelect}
          value={unit || "px"}
          onChange={(e) =>
            onChange(formatSize(num, e.target.value))
          }
          aria-label="Unit"
        >
          {UNITS.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
