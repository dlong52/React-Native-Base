import Constants from "expo-constants";
import React from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import { APP_NAME } from "@/consts/common";
import { getInitials } from "@/helpers/common";
import MainLayout from "@/layouts/MainLayout";
import { useAuth } from "@/providers/AuthenticationProvider";
import { useTheme } from "@/providers/ThemeProvider";

const Profile = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { user, logout } = useAuth();

  const displayName = user?.name || user?.username || "User";
  const appVersion = Constants.expoConfig?.version ?? "1.0.0";

  const handleLogout = () => {
    Alert.alert(t("profile.logoutConfirmTitle"), t("profile.logoutConfirmMessage"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("profile.logout"),
        style: "destructive",
        onPress: () => {
          void logout();
        },
      },
    ]);
  };

  return (
    <MainLayout title={t("profile.title")}>
      {/* Account */}
      <Card style={styles.accountCard}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text variant="h2" color={colors.primaryForeground}>
            {getInitials(displayName)}
          </Text>
        </View>
        <View style={styles.flex}>
          <Text variant="h3" numberOfLines={1}>
            {displayName}
          </Text>
          {user?.username ? (
            <Text variant="bodySm" color={colors.mutedForeground} numberOfLines={1}>
              @{user.username}
            </Text>
          ) : null}
          {user?.email ? (
            <Text variant="bodySm" color={colors.mutedForeground} numberOfLines={1}>
              {user.email}
            </Text>
          ) : null}
        </View>
      </Card>

      {/* Appearance */}
      <Card style={styles.section}>
        <View style={styles.sectionText}>
          <Text variant="label">{t("profile.appearance.title")}</Text>
          <Text variant="bodySm" color={colors.mutedForeground}>
            {t("profile.appearance.description")}
          </Text>
        </View>
        <ThemeSwitcher />
      </Card>

      {/* Language */}
      <Card style={styles.section}>
        <View style={styles.sectionText}>
          <Text variant="label">{t("profile.language.title")}</Text>
          <Text variant="bodySm" color={colors.mutedForeground}>
            {t("profile.language.description")}
          </Text>
        </View>
        <LanguageSwitcher fullWidth />
      </Card>

      {/* About */}
      <Card style={styles.aboutCard}>
        <View style={styles.flex}>
          <Text variant="label">{APP_NAME}</Text>
          <Text variant="caption" color={colors.mutedForeground}>
            {t("profile.about.version", { version: appVersion })}
          </Text>
        </View>
        <Icon
          name="information-circle-outline"
          size={22}
          color={colors.mutedForeground}
        />
      </Card>

      {/* Logout */}
      <Button
        label={t("profile.logout")}
        variant="destructive"
        fullWidth
        onPress={handleLogout}
        leftIcon={
          <Icon name="log-out-outline" size={20} color={colors.destructiveForeground} />
        }
      />
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  accountCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    gap: 12,
  },
  sectionText: {
    gap: 2,
  },
  aboutCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});

export default Profile;
