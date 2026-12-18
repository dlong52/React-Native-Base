import React from "react";
import { StyleSheet, View } from "react-native";
import { FallbackProps } from "react-error-boundary";
import { useTranslation } from "react-i18next";

import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import { useTheme } from "@/providers/ThemeProvider";

const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const message = error instanceof Error ? error.message : String(error);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text variant="h2" align="center">
        {t("errors.title")}
      </Text>
      <Text variant="bodySm" color={colors.mutedForeground} align="center">
        {message}
      </Text>
      <Button
        label={t("errors.retry")}
        onPress={resetErrorBoundary}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 10,
  },
  button: {
    marginTop: 12,
  },
});

export default ErrorFallback;
