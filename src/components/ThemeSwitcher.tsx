import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import Icon, { IconName } from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import { useTheme } from "@/providers/ThemeProvider";
import { ThemeMode } from "@/styles/theme";

const MODES: {
  value: ThemeMode;
  icon: IconName;
  labelKey: "light" | "dark" | "system";
}[] = [
  { value: "light", icon: "sunny-outline", labelKey: "light" },
  { value: "dark", icon: "moon-outline", labelKey: "dark" },
  { value: "system", icon: "phone-portrait-outline", labelKey: "system" },
];

const ThemeSwitcher = () => {
  const { t } = useTranslation();
  const { colors, mode, setMode } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.muted, borderColor: colors.border },
      ]}
    >
      {MODES.map((item) => {
        const active = mode === item.value;
        const tint = active ? colors.primaryForeground : colors.mutedForeground;

        return (
          <Pressable
            key={item.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => setMode(item.value)}
            style={[styles.item, active && { backgroundColor: colors.primary }]}
          >
            <Icon name={item.icon} size={18} color={tint} />
            <Text variant="caption" weight="600" color={tint}>
              {t(`profile.appearance.${item.labelKey}`)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    gap: 4,
  },
  item: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 9,
  },
});

export default ThemeSwitcher;
