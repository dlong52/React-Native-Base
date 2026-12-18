import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import Text from "@/components/ui/Text";
import { changeLanguage, LANG_ENUM, Language } from "@/i18n/config";
import { useTheme } from "@/providers/ThemeProvider";

const LANGUAGES: { value: Language; short: string; label: string }[] = [
  { value: LANG_ENUM.en, short: "EN", label: "English" },
  { value: LANG_ENUM.vn, short: "VI", label: "Tiếng Việt" },
];

interface LanguageSwitcherProps {
  /** Show full language names and stretch across the available width */
  fullWidth?: boolean;
}

const LanguageSwitcher = ({ fullWidth = false }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();
  const { colors } = useTheme();

  const current: Language = i18n.language === LANG_ENUM.vn ? LANG_ENUM.vn : LANG_ENUM.en;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.muted, borderColor: colors.border },
        fullWidth && styles.fullWidthContainer,
      ]}
    >
      {LANGUAGES.map((language) => {
        const active = current === language.value;

        return (
          <Pressable
            key={language.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => {
              if (!active) {
                void changeLanguage(language.value);
              }
            }}
            style={[
              styles.item,
              fullWidth && styles.fullWidthItem,
              active && { backgroundColor: colors.primary },
            ]}
          >
            <Text
              variant="caption"
              weight="700"
              color={active ? colors.primaryForeground : colors.mutedForeground}
            >
              {fullWidth ? language.label : language.short}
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
    alignSelf: "flex-start",
    borderRadius: 10,
    borderWidth: 1,
    padding: 3,
    gap: 2,
  },
  fullWidthContainer: {
    alignSelf: "stretch",
  },
  item: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  fullWidthItem: {
    flex: 1,
    paddingVertical: 10,
  },
});

export default LanguageSwitcher;
