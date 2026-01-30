import type { FieldAppearance } from "../model/types/schema";
import type { CSSProperties } from "react";

/** CSS variable names for input styling (set on wrapper, consumed by .fieldWrapper input) */
export const FIELD_INPUT_VARS = {
  height: "--field-input-height",
  backgroundColor: "--field-input-bg",
  border: "--field-input-border",
  borderRadius: "--field-input-radius",
  padding: "--field-input-padding",
  placeholderColor: "--field-placeholder-color",
  labelColor: "--field-label-color",
} as const;

/**
 * Wrapper gets only layout and typography (no background/border/padding),
 * so we don't get "two inputs" — the real input is the only styled box.
 */
export function getWrapperStyle(appearance?: FieldAppearance): CSSProperties {
  if (!appearance) return {};
  const style: CSSProperties = {};
  if (appearance.width) style.width = appearance.width;
  if (appearance.minHeight) style.minHeight = appearance.minHeight;
  if (appearance.maxWidth) style.maxWidth = appearance.maxWidth;
  if (appearance.color) style.color = appearance.color;
  if (appearance.fontSize) style.fontSize = appearance.fontSize;
  return style;
}

/** Build input/control style object from field appearance */
export function getInputStyle(appearance?: FieldAppearance): CSSProperties {
  if (!appearance) return {};
  const style: CSSProperties = {};
  if (appearance.inputHeight) style.height = appearance.inputHeight;
  if (appearance.inputBackgroundColor) style.backgroundColor = appearance.inputBackgroundColor;
  if (appearance.inputBorder) style.border = appearance.inputBorder;
  if (appearance.inputBorderRadius) style.borderRadius = appearance.inputBorderRadius;
  return style;
}

/** Build CSS custom properties for input/control (set on wrapper, applied to input inside) */
export function getInputCssVars(appearance?: FieldAppearance): Record<string, string> {
  if (!appearance) return {};
  const vars: Record<string, string> = {};
  const h = appearance.inputHeight ?? appearance.height;
  if (h) vars[FIELD_INPUT_VARS.height] = h;
  const bg = appearance.inputBackgroundColor ?? appearance.backgroundColor;
  if (bg) vars[FIELD_INPUT_VARS.backgroundColor] = bg;
  const border = appearance.inputBorder ?? appearance.border;
  if (border) vars[FIELD_INPUT_VARS.border] = border;
  const radius = appearance.inputBorderRadius ?? appearance.borderRadius;
  if (radius) vars[FIELD_INPUT_VARS.borderRadius] = radius;
  if (appearance.padding) vars[FIELD_INPUT_VARS.padding] = appearance.padding;
  if (appearance.placeholderColor) vars[FIELD_INPUT_VARS.placeholderColor] = appearance.placeholderColor;
  if (appearance.labelColor) vars[FIELD_INPUT_VARS.labelColor] = appearance.labelColor;
  return vars;
}
