import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useColorScheme } from "react-native";

import { ColorScheme, ThemeColors, ThemeMode, themes } from "@/styles/theme";

const THEME_STORAGE_KEY = "app_theme";

interface ThemeContextValue {
  /** Selected mode: light | dark | system */
  mode: ThemeMode;
  /** Resolved color scheme after applying the system preference */
  scheme: ColorScheme;
  isDark: boolean;
  colors: ThemeColors;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
}

export const ThemeProvider = ({
  children,
  defaultMode = "system",
}: ThemeProviderProps) => {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(defaultMode);

  useEffect(() => {
    let mounted = true;

    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((stored) => {
        if (mounted && (stored === "light" || stored === "dark" || stored === "system")) {
          setModeState(stored);
        }
      })
      .catch(() => {
        // Ignore storage read errors, keep the default mode
      });

    return () => {
      mounted = false;
    };
  }, []);

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    AsyncStorage.setItem(THEME_STORAGE_KEY, nextMode).catch(() => {
      // Ignore storage write errors
    });
  }, []);

  const scheme: ColorScheme =
    mode === "system" ? (systemScheme === "dark" ? "dark" : "light") : mode;
  const isDark = scheme === "dark";

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      scheme,
      isDark,
      colors: themes[scheme],
      setMode,
    }),
    [mode, scheme, isDark, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};
