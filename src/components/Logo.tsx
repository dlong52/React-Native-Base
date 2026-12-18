import React from "react";
import { StyleSheet, View } from "react-native";

import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import { APP_NAME } from "@/consts/common";
import { useTheme } from "@/providers/ThemeProvider";

interface LogoProps {
  size?: number;
  showText?: boolean;
}

const Logo = ({ size = 44, showText = false }: LogoProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.mark,
          {
            width: size,
            height: size,
            borderRadius: size * 0.28,
            backgroundColor: colors.primary,
          },
        ]}
      >
        <Icon name="layers-outline" size={size * 0.55} color={colors.primaryForeground} />
      </View>
      {showText ? <Text variant="h3">{APP_NAME}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  mark: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Logo;
