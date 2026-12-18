import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

import { useTheme } from "@/providers/ThemeProvider";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<PressableProps, "style" | "children"> {
  label?: string;
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

const HEIGHTS: Record<ButtonSize, number> = { sm: 38, md: 46, lg: 54 };
const FONT_SIZES: Record<ButtonSize, number> = { sm: 13, md: 15, lg: 16 };
const PADDING_HORIZONTAL: Record<ButtonSize, number> = { sm: 14, md: 18, lg: 22 };

const Button = ({
  label,
  children,
  variant = "primary",
  size = "md",
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  style,
  ...rest
}: ButtonProps) => {
  const { colors } = useTheme();

  const palette: Record<
    ButtonVariant,
    { background: string; foreground: string; border: string }
  > = {
    primary: {
      background: colors.primary,
      foreground: colors.primaryForeground,
      border: colors.primary,
    },
    secondary: {
      background: colors.secondary,
      foreground: colors.secondaryForeground,
      border: colors.secondary,
    },
    outline: {
      background: "transparent",
      foreground: colors.foreground,
      border: colors.border,
    },
    ghost: {
      background: "transparent",
      foreground: colors.foreground,
      border: "transparent",
    },
    destructive: {
      background: colors.destructive,
      foreground: colors.destructiveForeground,
      border: colors.destructive,
    },
  };

  const current = palette[variant];
  const isDisabled = Boolean(disabled) || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: HEIGHTS[size],
          paddingHorizontal: PADDING_HORIZONTAL[size],
          backgroundColor: current.background,
          borderColor: current.border,
          opacity: isDisabled ? 0.5 : pressed ? 0.85 : 1,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={current.foreground} />
      ) : (
        <>
          {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
          {children ??
            (label ? (
              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  { color: current.foreground, fontSize: FONT_SIZES[size] },
                ]}
              >
                {label}
              </Text>
            ) : null)}
          {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  fullWidth: {
    width: "100%",
  },
  label: {
    fontWeight: "600",
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Button;
