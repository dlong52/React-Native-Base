import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  createNavigationContainerRef,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useMemo } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import Logo from "@/components/Logo";
import Text from "@/components/ui/Text";
import BaseUrl from "@/consts/baseUrl";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import { useAuth } from "@/providers/AuthenticationProvider";
import { useTheme } from "@/providers/ThemeProvider";

import MainTabNavigator from "./MainTabNavigator";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * Root navigator.
 * Screens are grouped by auth state, so logging in/out automatically swaps the
 * navigator stacks (equivalent to `PrivateRoute` in the React JS base).
 */
const RootNavigator = () => {
  const { t } = useTranslation();
  const { isLogged, isBootstrapping } = useAuth();
  const { colors, isDark } = useTheme();

  const navigationTheme = useMemo(() => {
    const baseTheme = isDark ? DarkTheme : DefaultTheme;

    return {
      ...baseTheme,
      dark: isDark,
      colors: {
        ...baseTheme.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.card,
        text: colors.foreground,
        border: colors.border,
        notification: colors.destructive,
      },
    };
  }, [colors, isDark]);

  if (isBootstrapping) {
    return (
      <View style={[styles.boot, { backgroundColor: colors.background }]}>
        <Logo size={56} />
        <ActivityIndicator size="large" color={colors.primary} style={styles.spinner} />
        <Text variant="caption">{t("common.loading")}</Text>
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef} theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade" }}>
        {isLogged ? (
          <>
            <Stack.Screen name={BaseUrl.Main} component={MainTabNavigator} />
            <Stack.Screen
              name={BaseUrl.NotFound}
              component={NotFound}
              options={{ animation: "slide_from_right" }}
            />
          </>
        ) : (
          <>
            <Stack.Screen name={BaseUrl.Login} component={Login} />
            <Stack.Screen name={BaseUrl.NotFound} component={NotFound} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  spinner: {
    marginTop: 8,
  },
});

export default RootNavigator;
