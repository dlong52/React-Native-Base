import { get } from "lodash";
import React, { useState } from "react";
import { Pressable } from "react-native";

import Input, { InputProps } from "@/components/ui/Input";
import Icon from "@/components/ui/Icon";
import { AdditionalFormikProps } from "@/interfaces/common";
import { useTheme } from "@/providers/ThemeProvider";

export interface InputFieldProps extends Omit<
  InputProps,
  "value" | "onChangeText" | "onBlur" | "error"
> {
  afterOnChangeText?: (text: string) => void;
  afterOnBlur?: () => void;
}

/**
 * Formik-connected text input.
 * Pass `secureTextEntry` to get a password field with a visibility toggle.
 */
const InputField = (props: InputFieldProps & AdditionalFormikProps) => {
  const {
    field,
    form,
    label,
    required,
    helperText,
    secureTextEntry,
    rightIcon,
    afterOnChangeText,
    afterOnBlur,
    ...rest
  } = props;

  const { colors } = useTheme();
  const { name } = field;
  const { values, errors, touched, setFieldValue, setFieldTouched } = form;
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));

  const errorMessage = get(touched, name)
    ? (get(errors, name) as string | undefined)
    : undefined;
  const isPassword = Boolean(secureTextEntry);

  return (
    <Input
      label={label}
      required={required}
      helperText={helperText}
      error={errorMessage}
      value={(values[name] as string | undefined) ?? ""}
      onChangeText={(text) => {
        setFieldValue(name, text);
        afterOnChangeText?.(text);
      }}
      onBlur={() => {
        setFieldTouched(name, true);
        afterOnBlur?.();
      }}
      secureTextEntry={isPassword ? hidden : false}
      rightIcon={
        isPassword ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => setHidden((prev) => !prev)}
          >
            <Icon
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={colors.mutedForeground}
            />
          </Pressable>
        ) : (
          rightIcon
        )
      }
      {...rest}
    />
  );
};

export default InputField;
