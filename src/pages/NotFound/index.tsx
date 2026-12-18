import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";

import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import BaseUrl from "@/consts/baseUrl";
import { useAuth } from "@/providers/AuthenticationProvider";
import { useTheme } from "@/providers/ThemeProvider";
import { RootStackParamList } from "@/routes/types";

type Props = NativeStackScreenProps<RootStackParamList, "NotFound">;

const NotFound = ({ navigation }: Props) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { isLogged } = useAuth();

  const handleGoHome = () => {
    if (isLogged) {
      navigation.reset({ index: 0, routes: [{ name: BaseUrl.Main }] });
      return;
    }
    navigation.reset({ index: 0, routes: [{ name: BaseUrl.Login }] });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text variant="h1" style={styles.code}>
        404
      </Text>
      <Text variant="h3">{t("notFound.title")}</Text>
      <Text
        variant="bodySm"
        align="center"
        color={colors.mutedForeground}
        style={styles.text}
      >
        {t("notFound.description")}
      </Text>
      <Button
        label={t("notFound.backHome")}
        onPress={handleGoHome}
        style={styles.button}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 8,
  },
  code: {
    fontSize: 84,
    lineHeight: 92,
  },
  text: {
    maxWidth: 300,
  },
  button: {
    marginTop: 16,
  },
});

export default React.memo(NotFound);
