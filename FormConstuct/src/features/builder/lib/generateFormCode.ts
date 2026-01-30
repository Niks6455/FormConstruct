import type { FormSchema, FieldSchema, FieldAppearance } from "../model/types/schema";

const WRAPPER_APPEARANCE_KEYS: (keyof FieldAppearance)[] = [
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
];
const INPUT_APPEARANCE_KEYS: (keyof FieldAppearance)[] = [
  "inputHeight",
  "inputBackgroundColor",
  "inputBorder",
  "inputBorderRadius",
];

const CSS_VAR_KEYS: { key: keyof FieldAppearance; varName: string }[] = [
  { key: "labelColor", varName: "--field-label-color" },
  { key: "placeholderColor", varName: "--field-placeholder-color" },
];

function styleObjectString(
  appearance: FieldAppearance | undefined,
  keys: (keyof FieldAppearance)[]
): string {
  if (!appearance) return "";
  const entries: string[] = [];
  for (const k of keys) {
    const v = appearance[k];
    if (v != null && v !== "")
      entries.push(`${String(k)}: "${String(v).replace(/"/g, '\\"')}"`);
  }
  for (const { key, varName } of CSS_VAR_KEYS) {
    const v = appearance[key];
    if (v != null && v !== "")
      entries.push(`"${varName}": "${String(v).replace(/"/g, '\\"')}"`);
  }
  if (entries.length === 0) return "";
  return ` style={{ ${entries.join(", ")} }}`;
}

function fieldToJsx(field: FieldSchema): string {
  const name = field.name;
  const label = field.label ?? field.name;
  const placeholder = field.placeholder ?? "";
  const required = field.required ? ` required="${field.required}"` : "";
  const minLength = field.minLength
    ? ` minLength={{ value: ${field.minLength.value}, message: "${field.minLength.message.replace(/"/g, '\\"')}" }}`
    : "";
  const maxLength = field.maxLength
    ? ` maxLength={{ value: ${field.maxLength.value}, message: "${field.maxLength.message.replace(/"/g, '\\"')}" }}`
    : "";
  const pattern = field.pattern
    ? ` pattern={{ value: /${field.pattern.value.replace(/\//g, "\\/")}/, message: "${field.pattern.message.replace(/"/g, '\\"')}" }}`
    : "";
  const maska = field.maska
    ? ` maska={{ required: "${(field.maska.required ?? "").replace(/"/g, '\\"')}", format: "${field.maska.format.replace(/"/g, '\\"')}", mask: "${field.maska.mask.replace(/"/g, '\\"')}" }}`
    : "";
  const wc = field.ui?.wrapperClass ?? "";
  const ic = field.ui?.inputClass ?? "input";
  const lc = field.ui?.labelClass ?? "";
  const ec = field.ui?.errorClass ?? "error";
  const layoutClass = wc ? ` className="${wc}"` : "";
  const app = field.ui?.appearance;
  const wrapperStyle = styleObjectString(app, WRAPPER_APPEARANCE_KEYS);
  const inputStyle = styleObjectString(app, INPUT_APPEARANCE_KEYS);
  const hasWrapperStyle = wrapperStyle.length > 0;
  const hasAnyStyle = hasWrapperStyle || inputStyle.length > 0;
  const mergedStyle =
    inputStyle.length > 0
      ? styleObjectString(app, [...WRAPPER_APPEARANCE_KEYS, ...INPUT_APPEARANCE_KEYS])
      : wrapperStyle;

  const wrap = (inner: string) =>
    hasAnyStyle ? `      <div${mergedStyle}>\n${inner}\n      </div>` : inner;

  const layoutProps = [
    `name="${name}"`,
    required,
    minLength,
    maxLength,
    pattern,
    maska,
  ]
    .filter(Boolean)
    .join(" ");

  switch (field.type) {
    case "input":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormInput placeholder="${placeholder}" className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "password":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormPasswordInput placeholder="${placeholder}" className="input-wrap" inputClassName="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "textarea":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormTextarea rows={4} placeholder="${placeholder}" className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "masked":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormMaskedInput className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "select": {
      const opts =
        field.options
          ?.map(
            (o) =>
              `{ value: "${o.value.replace(/"/g, '\\"')}", label: "${o.label.replace(/"/g, '\\"')}" }`
          )
          .join(", ") ?? "";
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormSelect placeholder="${placeholder}" options={[${opts}]} className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );
    }

    case "number":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormNumber placeholder="${placeholder}" className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "date":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormDate type="date" className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "range":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormRange range="single" min={0} max={10} showValue className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "file":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <FormFileInput accept="*" className="${ic}" />
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "checkbox":
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <label className="flex items-center gap-2">
          <FormCheckbox value={true} /> ${label}
        </label>
        <FormError className="${ec}" />
      </FormInputLayout>`
      );

    case "radio": {
      const opts =
        field.options
          ?.map(
            (o) =>
              `<label className="flex items-center gap-2"><FormRadio value="${o.value.replace(/"/g, '\\"')}" /> ${o.label}</label>`
          )
          .join("\n        ") ?? "";
      return wrap(
        `      <FormInputLayout ${layoutProps}${layoutClass}>
        <FormLabel className="${lc}">${label}</FormLabel>
        <div className="flex gap-4">
        ${opts}
        </div>
        <FormError className="${ec}" />
      </FormInputLayout>`
      );
    }

    default:
      return `      <!-- Unknown type: ${field.type} -->`;
  }
}

function formDataTypes(schema: FormSchema): string {
  const entries = schema.fields.map((f) => {
    let t = "string";
    if (f.type === "number" || f.type === "range") t = "number";
    if (f.type === "file") t = "FileList";
    if (f.type === "checkbox") t = "boolean";
    if (f.type === "date") t = "string";
    return `  ${f.name}${f.required ? "" : "?"}: ${t};`;
  });
  return entries.length ? entries.join("\n") : "  // no fields";
}

export function generateFormCode(schema: FormSchema): string {
  const typeName = schema.meta.name + "Data";
  const fieldsJsx = schema.fields.map(fieldToJsx).join("\n\n");

  return `import {
  FormProvider,
  FormInputLayout,
  FormLabel,
  FormInput,
  FormPasswordInput,
  FormTextarea,
  FormMaskedInput,
  FormSelect,
  FormNumber,
  FormDate,
  FormRange,
  FormFileInput,
  FormCheckbox,
  FormRadio,
  FormError,
  FormButton,
} from "@arturton/react-form-constructor";

type ${typeName} = {
${formDataTypes(schema)}
};

export function ${schema.meta.name}() {
  const ${schema.meta.submitHandlerName} = (data: ${typeName}) => {
    console.log(data);
  };

  return (
    <FormProvider<${typeName}>
      funSubmit={${schema.meta.submitHandlerName}}
      className="flex flex-col gap-4"
    >
${fieldsJsx}

      <FormButton className="btn" disabledError>
        Отправить
      </FormButton>
    </FormProvider>
  );
}
`;
}
