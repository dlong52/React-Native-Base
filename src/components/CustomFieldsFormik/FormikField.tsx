import { FastField, Field } from "formik";
import React from "react";

type FormikFieldProps<TComponentProps> = {
  name: string;
  isFastField?: boolean;
  component: React.ComponentType<TComponentProps>;
} & Omit<TComponentProps, "name" | "component" | "field" | "form">;

/**
 * Thin wrapper around Formik's <Field /> to bind custom field components,
 * mirroring `CustomFieldsFormik/FormikField.tsx` from the React JS base.
 */
function FormikField<TComponentProps>({
  name,
  isFastField = false,
  component,
  ...rest
}: FormikFieldProps<TComponentProps>) {
  const WrapperComponent = isFastField ? FastField : Field;

  return (
    <WrapperComponent
      name={name}
      component={component as React.ComponentType<any>}
      {...(rest as Record<string, unknown>)}
    />
  );
}

export default FormikField;
