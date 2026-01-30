export type FieldType =
  | "input"
  | "password"
  | "textarea"
  | "masked"
  | "select"
  | "number"
  | "date"
  | "range"
  | "file"
  | "checkbox"
  | "radio";

export type FieldSchema = {
  id: string;
  type: FieldType;
  name: string;
  label?: string;
  placeholder?: string;

  required?: string;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  pattern?: { value: string; message: string };
  validate?: string;

  maska?: {
    format: string;
    mask: string;
    required?: string;
  };

  options?: { value: string; label: string }[];

  /** CSS class names for layout components */
  ui?: {
    wrapperClass?: string;
    inputClass?: string;
    labelClass?: string;
    errorClass?: string;
    /** Custom appearance (applied to wrapper and inherited by input where applicable) */
    appearance?: FieldAppearance;
  };
}

/** Customizable visual style for a field (wrapper + input) */
export type FieldAppearance = {
  width?: string;
  height?: string;
  minHeight?: string;
  maxWidth?: string;
  borderRadius?: string;
  backgroundColor?: string;
  color?: string;
  border?: string;
  padding?: string;
  fontSize?: string;
  /** Input/control specific (height, background, border) */
  inputHeight?: string;
  inputBackgroundColor?: string;
  inputBorder?: string;
  inputBorderRadius?: string;
  /** Label and placeholder text color */
  labelColor?: string;
  placeholderColor?: string;
};

export type FormSchema = {
  meta: {
    name: string;
    submitHandlerName: string;
  };
  fields: FieldSchema[];
};
