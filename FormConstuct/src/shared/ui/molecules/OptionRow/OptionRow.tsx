import { Input } from "../../atoms/Input/Input";
import { Label } from "../../atoms/Label/Label";
import { Button } from "../../atoms/Button/Button";
import styles from "./OptionRow.module.scss";

export type OptionItem = { value: string; label: string };

type OptionRowProps = {
  value: string;
  label: string;
  onValueChange: (value: string) => void;
  onLabelChange: (label: string) => void;
  onRemove: () => void;
  valuePlaceholder?: string;
  labelPlaceholder?: string;
};

export function OptionRow({
  value,
  label,
  onValueChange,
  onLabelChange,
  onRemove,
  valuePlaceholder,
  labelPlaceholder,
}: OptionRowProps) {
  return (
    <div className={styles.row}>
      <Input
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={valuePlaceholder ?? "value"}
      />
      <Input
        value={label}
        onChange={(e) => onLabelChange(e.target.value)}
        placeholder={labelPlaceholder ?? "label"}
      />
      <Button variant="danger" className={styles.removeBtn} onClick={onRemove}>
        ×
      </Button>
    </div>
  );
}

type OptionsListProps = {
  options: OptionItem[];
  onChange: (options: OptionItem[]) => void;
  addLabel?: string;
};

export function OptionsList({
  options,
  onChange,
  addLabel = "+ Add option",
}: OptionsListProps) {
  const update = (index: number, patch: Partial<OptionItem>) => {
    const next = [...options];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };

  const remove = (index: number) => {
    const next = options.filter((_, i) => i !== index);
    onChange(next.length ? next : []);
  };

  const add = () => {
    onChange([...options, { value: "", label: "" }]);
  };

  return (
    <div className={styles.list}>
      <Label>Options</Label>
      {options.map((opt, i) => (
        <OptionRow
          key={i}
          value={opt.value}
          label={opt.label}
          onValueChange={(v) => update(i, { value: v })}
          onLabelChange={(l) => update(i, { label: l })}
          onRemove={() => remove(i)}
        />
      ))}
      <Button variant="ghost" className={styles.addBtn} onClick={add}>
        {addLabel}
      </Button>
    </div>
  );
}
