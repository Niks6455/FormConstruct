import {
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
import type { FieldSchema, FormSchema } from "../../../model/types/schema";
import {
  getWrapperStyle,
  getInputCssVars,
} from "../../../lib/fieldAppearanceStyles";
import { SectionTitle } from "../../../../../shared/ui";
import styles from "./Preview.module.scss";

type FormData = Record<string, unknown>;

function renderField(field: FieldSchema) {
  const app = field.ui?.appearance;
  const wrapperStyle = getWrapperStyle(app);
  const inputCssVars = getInputCssVars(app);
  const hasAppearance =
    Object.keys(wrapperStyle).length > 0 ||
    Object.keys(inputCssVars).length > 0;
  const wrapperStyleMerged = {
    ...wrapperStyle,
    ...(inputCssVars as React.CSSProperties),
  } as React.CSSProperties;

  const layoutProps = {
    name: field.name,
    required: field.required,
    minLength: field.minLength,
    maxLength: field.maxLength,
    pattern: field.pattern
      ? { value: new RegExp(field.pattern.value), message: field.pattern.message }
      : undefined,
    className: field.ui?.wrapperClass,
    maska: field.maska
      ? {
          format: field.maska.format,
          mask: field.maska.mask,
          required: field.maska.required ?? "",
        }
      : undefined,
  };

  const label = field.label ?? field.name;
  const placeholder = field.placeholder ?? "";
  const ic = field.ui?.inputClass ?? "input";
  const lc = field.ui?.labelClass ?? "";
  const ec = field.ui?.errorClass ?? "error";

  const wrap = (content: React.ReactNode) =>
    hasAppearance ? (
      <div key={field.id} className={styles.fieldWrapper} style={wrapperStyleMerged}>
        {content}
      </div>
    ) : (
      <div key={field.id}>{content}</div>
    );

  switch (field.type) {
    case "input":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormInput placeholder={placeholder} className={ic} />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "password":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormPasswordInput
            placeholder={placeholder}
            className="input-wrap"
            inputClassName={ic}
          />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "textarea":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormTextarea rows={4} placeholder={placeholder} className={ic} />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "masked":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormMaskedInput className={ic} />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "select":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormSelect
            placeholder={placeholder}
            options={field.options ?? []}
            className={ic}
          />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "number":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormNumber placeholder={placeholder} className={ic} />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "date":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormDate type="date" className={ic} />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "range":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormRange
            range="single"
            min={0}
            max={10}
            showValue
            className={ic}
          />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "file":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <FormFileInput accept="*" className={ic} />
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "checkbox":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <label className="flex items-center gap-2">
            <FormCheckbox value={true} /> {label}
          </label>
          <FormError className={ec} />
        </FormInputLayout>
      );
    case "radio":
      return wrap(
        <FormInputLayout {...layoutProps}>
          <FormLabel className={lc}>{label}</FormLabel>
          <div className="flex gap-4">
            {(field.options ?? []).map((opt) => (
              <label key={opt.value} className="flex items-center gap-2">
                <FormRadio value={opt.value} /> {opt.label}
              </label>
            ))}
          </div>
          <FormError className={ec} />
        </FormInputLayout>
      );
    default:
      return null;
  }
}

type PreviewProps = {
  schema: FormSchema;
};

export function Preview({ schema }: PreviewProps) {
  const handleSubmit = (data: FormData) => {
    console.log("Preview submit:", data);
  };

  return (
    <div className={styles.preview}>
      <SectionTitle className={styles.previewTitle}>Live Preview</SectionTitle>
      <FormProvider<FormData>
        funSubmit={handleSubmit}
        className={styles.previewForm}
      >
        {schema.fields.map(renderField)}
        <FormButton className="btn" disabledError>
          Submit
        </FormButton>
      </FormProvider>
    </div>
  );
}
