import { Label } from "../../atoms/Label/Label";
import { Input } from "../../atoms/Input/Input";
import styles from "./FormField.module.scss";

type FormFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "number";
  id?: string;
};

export function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  id,
}: FormFieldProps) {
  return (
    <div className={styles.group}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

type FormFieldPairProps = {
  label: string;
  valueA: string;
  valueB: string;
  onChangeA: (value: string) => void;
  onChangeB: (value: string) => void;
  placeholderA?: string;
  placeholderB?: string;
  typeA?: "text" | "number";
};

export function FormFieldPair({
  label,
  valueA,
  valueB,
  onChangeA,
  onChangeB,
  placeholderA,
  placeholderB,
  typeA = "text",
}: FormFieldPairProps) {
  return (
    <div className={styles.group}>
      <Label>{label}</Label>
      <div className={styles.row}>
        <Input
          type={typeA}
          value={valueA}
          onChange={(e) => onChangeA(e.target.value)}
          placeholder={placeholderA}
        />
        <Input
          type="text"
          value={valueB}
          onChange={(e) => onChangeB(e.target.value)}
          placeholder={placeholderB}
        />
      </div>
    </div>
  );
}
