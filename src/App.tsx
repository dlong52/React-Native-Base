import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { I18nextProvider } from "react-i18next";
import { SafeAreaProvider } from "react-native-safe-area-context";

import AppToast from "@/components/ToastConfig";
import ErrorFallback from "@/components/ErrorFallback";
import i18n from "@/i18n/config";
import AuthenticationProvider from "@/providers/AuthenticationProvider";
import { ThemeProvider, useTheme } from "@/providers/ThemeProvider";
import RootNavigator from "@/routes/RootNavigator";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});

const AppContent = () => {
  const { isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <RootNavigator />
      </ErrorBoundary>
      <AppToast />
    </>
  );
};

const App = () => {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider>
            <AuthenticationProvider>
              <AppContent />
            </AuthenticationProvider>
          </ThemeProvider>
        </I18nextProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};

export default App;
