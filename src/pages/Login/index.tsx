import { Formik } from "formik";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

import FormikField from "@/components/CustomFieldsFormik/FormikField";
import InputField from "@/components/CustomFieldsFormik/InputField";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import { useAuth } from "@/providers/AuthenticationProvider";
import { useTheme } from "@/providers/ThemeProvider";

interface LoginFormValues {
  username: string;
  password: string;
}

const Login = () => {
  const { t } = useTranslation();
  const { login, loading } = useAuth();
  const { colors } = useTheme();

  const initialValues: LoginFormValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string().trim().required(t("login.validation.usernameRequired")),
    password: Yup.string().required(t("login.validation.passwordRequired")),
  });

  const handleSubmit = async (values: LoginFormValues) => {
    await login({
      username: values.username.trim(),
      password: values.password,
    });
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topBar}>
            <LanguageSwitcher />
          </View>

          <View style={styles.header}>
            <Logo size={64} />
            <Text variant="h1" align="center" style={styles.title}>
              {t("login.title")}
            </Text>
            <Text variant="bodySm" color={colors.mutedForeground} align="center">
              {t("login.subtitle")}
            </Text>
          </View>

          <Card style={styles.card}>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {(formik) => (
                <View style={styles.form}>
                  <FormikField
                    component={InputField}
                    name="username"
                    label={t("login.fields.username.label")}
                    placeholder={t("login.fields.username.placeholder")}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    textContentType="username"
                    leftIcon={
                      <Icon
                        name="person-outline"
                        size={20}
                        color={colors.mutedForeground}
                      />
                    }
                    required
                  />

                  <FormikField
                    component={InputField}
                    name="password"
                    label={t("login.fields.password.label")}
                    placeholder={t("login.fields.password.placeholder")}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                    textContentType="password"
                    leftIcon={
                      <Icon
                        name="lock-closed-outline"
                        size={20}
                        color={colors.mutedForeground}
                      />
                    }
                    required
                  />

                  <Button
                    label={t("login.buttons.login")}
                    onPress={() => formik.handleSubmit()}
                    loading={formik.isSubmitting || loading}
                    fullWidth
                    leftIcon={
                      <Icon
                        name="log-in-outline"
                        size={20}
                        color={colors.primaryForeground}
                      />
                    }
                    style={styles.submitButton}
                  />
                </View>
              )}
            </Formik>
          </Card>

          <Text variant="caption" align="center" color={colors.mutedForeground}>
            {t("login.footer")}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 24,
  },
  topBar: {
    position: "absolute",
    top: 12,
    right: 20,
  },
  header: {
    alignItems: "center",
    gap: 10,
    marginTop: 32,
  },
  title: {
    marginTop: 8,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  form: {
    gap: 16,
  },
  submitButton: {
    marginTop: 4,
  },
});

export default Login;
