import React, { forwardRef, useState } from "react";
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

import Text from "@/components/ui/Text";
import { useTheme } from "@/providers/ThemeProvider";

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

const Input = forwardRef<React.ComponentRef<typeof TextInput>, InputProps>(
  (
    {
      label,
      error,
      helperText,
      required,
      leftIcon,
      rightIcon,
      containerStyle,
      style,
      onFocus,
      onBlur,
      editable = true,
      ...rest
    },
    ref,
  ) => {
    const { colors } = useTheme();
    const [focused, setFocused] = useState(false);

    const borderColor = error ? colors.destructive : focused ? colors.ring : colors.input;

    return (
      <View style={[styles.container, containerStyle]}>
        {label ? (
          <Text variant="label" style={styles.label}>
            {label}
            {required ? (
              <Text variant="label" color={colors.destructive}>
                {" "}
                *
              </Text>
            ) : null}
          </Text>
        ) : null}

        <View
          style={[
            styles.inputWrapper,
            {
              borderColor,
              backgroundColor: colors.card,
              opacity: editable ? 1 : 0.6,
            },
          ]}
        >
          {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
          <TextInput
            ref={ref}
            placeholderTextColor={colors.mutedForeground}
            selectionColor={colors.primary}
            style={[styles.input, { color: colors.foreground }, style]}
            editable={editable}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            {...rest}
          />
          {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
        </View>

        {error ? (
          <Text variant="error">{error}</Text>
        ) : helperText ? (
          <Text variant="caption">{helperText}</Text>
        ) : null}
      </View>
    );
  },
);

Input.displayName = "Input";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 6,
  },
  label: {
    marginLeft: 2,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 10,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Input;
