export type ThemeMode = "light" | "dark" | "system";
export type ColorScheme = "light" | "dark";

export interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  success: string;
  warning: string;
  border: string;
  input: string;
  ring: string;
  white: string;
  black: string;
}

export const lightColors: ThemeColors = {
  background: "#F8FAFC",
  foreground: "#0F172A",
  card: "#FFFFFF",
  cardForeground: "#0F172A",
  primary: "#2563EB",
  primaryForeground: "#FFFFFF",
  secondary: "#F1F5F9",
  secondaryForeground: "#0F172A",
  muted: "#F1F5F9",
  mutedForeground: "#64748B",
  accent: "#EFF6FF",
  accentForeground: "#1D4ED8",
  destructive: "#DC2626",
  destructiveForeground: "#FFFFFF",
  success: "#16A34A",
  warning: "#D97706",
  border: "#E2E8F0",
  input: "#CBD5E1",
  ring: "#93C5FD",
  white: "#FFFFFF",
  black: "#000000",
};

export const darkColors: ThemeColors = {
  background: "#09090B",
  foreground: "#FAFAFA",
  card: "#18181B",
  cardForeground: "#FAFAFA",
  primary: "#3B82F6",
  primaryForeground: "#FFFFFF",
  secondary: "#27272A",
  secondaryForeground: "#FAFAFA",
  muted: "#27272A",
  mutedForeground: "#A1A1AA",
  accent: "#1E3A8A",
  accentForeground: "#DBEAFE",
  destructive: "#EF4444",
  destructiveForeground: "#FFFFFF",
  success: "#22C55E",
  warning: "#F59E0B",
  border: "#27272A",
  input: "#3F3F46",
  ring: "#1D4ED8",
  white: "#FFFFFF",
  black: "#000000",
};

export const themes: Record<ColorScheme, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;
