import React from "react";
import { StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon, { IconName } from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import cachedKeys from "@/consts/cachedKeys";
import { getInitials } from "@/helpers/common";
import MainLayout from "@/layouts/MainLayout";
import { useAuth } from "@/providers/AuthenticationProvider";
import { useTheme } from "@/providers/ThemeProvider";
import { useGet, useSave } from "@/stores/useStores";

type FeatureKey = "auth" | "data" | "state" | "i18n";

const FEATURES: { key: FeatureKey; icon: IconName }[] = [
  { key: "auth", icon: "shield-checkmark-outline" },
  { key: "data", icon: "cloud-download-outline" },
  { key: "state", icon: "cube-outline" },
  { key: "i18n", icon: "language-outline" },
];

const Home = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { user } = useAuth();

  // Global Zustand store demo
  const save = useSave();
  const count = useGet<number>(cachedKeys.counter) ?? 0;

  const displayName = user?.name || user?.username || t("home.guest");

  return (
    <MainLayout title={t("home.title")} headerRight={<LanguageSwitcher />}>
      {/* Greeting */}
      <Card style={styles.greetingCard}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text variant="h3" color={colors.primaryForeground}>
            {getInitials(displayName)}
          </Text>
        </View>
        <View style={styles.flex}>
          <Text variant="h3" numberOfLines={1}>
            {t("home.greeting", { name: displayName })}
          </Text>
          <Text variant="bodySm" color={colors.mutedForeground}>
            {t("home.greetingSubtitle")}
          </Text>
        </View>
      </Card>

      {/* Features */}
      <View style={styles.section}>
        <Text variant="h3">{t("home.featuresTitle")}</Text>
        {FEATURES.map((feature) => (
          <Card key={feature.key} style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: colors.accent }]}>
              <Icon name={feature.icon} size={22} color={colors.accentForeground} />
            </View>
            <View style={styles.flex}>
              <Text variant="label">{t(`home.features.${feature.key}.title`)}</Text>
              <Text variant="bodySm" color={colors.mutedForeground}>
                {t(`home.features.${feature.key}.description`)}
              </Text>
            </View>
          </Card>
        ))}
      </View>

      {/* Zustand demo */}
      <Card style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.flex}>
            <Text variant="label">{t("home.zustand.title")}</Text>
            <Text variant="bodySm" color={colors.mutedForeground}>
              {t("home.zustand.description")}
            </Text>
          </View>
          <Text variant="h1" color={colors.primary}>
            {count}
          </Text>
        </View>
        <View style={styles.buttonRow}>
          <Button
            label={t("home.zustand.increment")}
            onPress={() => save(cachedKeys.counter, count + 1)}
            leftIcon={
              <Icon name="add-outline" size={18} color={colors.primaryForeground} />
            }
            style={styles.flex}
          />
          <Button
            label={t("home.zustand.reset")}
            variant="outline"
            onPress={() => save(cachedKeys.counter, 0)}
            style={styles.flex}
          />
        </View>
      </Card>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  greetingCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
});

export default Home;
