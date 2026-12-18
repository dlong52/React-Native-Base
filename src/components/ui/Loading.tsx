import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import Text from "@/components/ui/Text";
import { useTheme } from "@/providers/ThemeProvider";

interface LoadingProps {
  fullScreen?: boolean;
  label?: string;
}

const Loading = ({ fullScreen = false, label }: LoadingProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        fullScreen && { flex: 1, backgroundColor: colors.background },
      ]}
    >
      <ActivityIndicator size="large" color={colors.primary} />
      {label ? (
        <Text variant="bodySm" color={colors.mutedForeground}>
          {label}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
});

export default Loading;
