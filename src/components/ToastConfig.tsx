import React, { useMemo } from "react";
import Toast, {
  BaseToast,
  ErrorToast,
  InfoToast,
  ToastConfig,
} from "react-native-toast-message";

import { useTheme } from "@/providers/ThemeProvider";

/**
 * Themed toast host. Must be rendered as the last component in the app tree.
 */
const AppToast = () => {
  const { colors } = useTheme();

  const config = useMemo<ToastConfig>(
    () => ({
      success: (props) => (
        <BaseToast
          {...props}
          style={{
            borderLeftColor: colors.success,
            backgroundColor: colors.card,
            borderLeftWidth: 4,
          }}
          contentContainerStyle={{ paddingHorizontal: 14 }}
          text1Style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}
          text2Style={{ fontSize: 13, color: colors.mutedForeground }}
          text1NumberOfLines={2}
          text2NumberOfLines={3}
        />
      ),
      error: (props) => (
        <ErrorToast
          {...props}
          style={{
            borderLeftColor: colors.destructive,
            backgroundColor: colors.card,
            borderLeftWidth: 4,
          }}
          contentContainerStyle={{ paddingHorizontal: 14 }}
          text1Style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}
          text2Style={{ fontSize: 13, color: colors.mutedForeground }}
          text1NumberOfLines={2}
          text2NumberOfLines={3}
        />
      ),
      info: (props) => (
        <InfoToast
          {...props}
          style={{
            borderLeftColor: colors.primary,
            backgroundColor: colors.card,
            borderLeftWidth: 4,
          }}
          contentContainerStyle={{ paddingHorizontal: 14 }}
          text1Style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}
          text2Style={{ fontSize: 13, color: colors.mutedForeground }}
          text1NumberOfLines={2}
          text2NumberOfLines={3}
        />
      ),
    }),
    [colors],
  );

  return <Toast config={config} topOffset={56} />;
};

export default AppToast;
