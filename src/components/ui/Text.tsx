import React from "react";
import {
  StyleSheet,
  Text as RNText,
  TextProps as RNTextProps,
  TextStyle,
} from "react-native";

import { useTheme } from "@/providers/ThemeProvider";
import { ThemeColors } from "@/styles/theme";

export type TextVariant =
  "h1" | "h2" | "h3" | "body" | "bodySm" | "label" | "caption" | "error";

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  /** A theme colour key (e.g. "primary") or any raw colour string */
  color?: keyof ThemeColors | (string & {});
  align?: TextStyle["textAlign"];
  weight?: TextStyle["fontWeight"];
}

const variantStyles = StyleSheet.create<Record<TextVariant, TextStyle>>({
  h1: { fontSize: 30, lineHeight: 36, fontWeight: "700", letterSpacing: -0.5 },
  h2: { fontSize: 24, lineHeight: 30, fontWeight: "700", letterSpacing: -0.3 },
  h3: { fontSize: 18, lineHeight: 24, fontWeight: "600" },
  body: { fontSize: 16, lineHeight: 24, fontWeight: "400" },
  bodySm: { fontSize: 14, lineHeight: 20, fontWeight: "400" },
  label: { fontSize: 14, lineHeight: 20, fontWeight: "600" },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "400" },
  error: { fontSize: 12, lineHeight: 16, fontWeight: "500" },
});

const Text = ({ variant = "body", color, align, weight, style, ...rest }: TextProps) => {
  const { colors } = useTheme();

  const defaultColor =
    variant === "caption"
      ? colors.mutedForeground
      : variant === "error"
        ? colors.destructive
        : colors.foreground;

  const resolvedColor = color
    ? color in colors
      ? colors[color as keyof ThemeColors]
      : color
    : defaultColor;

  return (
    <RNText
      {...rest}
      style={[
        variantStyles[variant],
        { color: resolvedColor },
        align ? { textAlign: align } : null,
        weight ? { fontWeight: weight } : null,
        style,
      ]}
    />
  );
};

export default Text;
