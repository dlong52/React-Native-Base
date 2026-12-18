import { getLocales } from "expo-localization";
import i18n, {
  changeLanguage as changeI18nLanguage,
  use as registerI18nextPlugin,
} from "i18next";
import { initReactI18next } from "react-i18next";

import { storage } from "@/helpers/storage";
import sharedEn from "./en/shared.json";
import sharedVn from "./vn/shared.json";

export const LANG_ENUM = {
  en: "en",
  vn: "vn",
} as const;

export type Language = (typeof LANG_ENUM)[keyof typeof LANG_ENUM];

export const KEY_LANG = "app_language";
export const defaultNS = "shared";

export const resources = {
  en: {
    shared: sharedEn,
  },
  vn: {
    shared: sharedVn,
  },
} as const;

registerI18nextPlugin(initReactI18next).init({
  lng: LANG_ENUM.en,
  fallbackLng: LANG_ENUM.en,
  resources,
  defaultNS,
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
});

const normalizeLanguage = (value: string | null | undefined): Language | null => {
  if (!value) return null;
  const lower = value.toLowerCase();
  if (lower.startsWith("vi") || lower === LANG_ENUM.vn) return LANG_ENUM.vn;
  if (lower.startsWith("en") || lower === LANG_ENUM.en) return LANG_ENUM.en;
  return null;
};

/** Load the saved language, falling back to the device language, then English. */
export const initLanguage = async () => {
  const stored = await storage.getLanguage();
  const deviceLanguage = normalizeLanguage(getLocales()[0]?.languageCode);
  const nextLanguage = normalizeLanguage(stored) ?? deviceLanguage ?? LANG_ENUM.en;

  if (i18n.language !== nextLanguage) {
    await changeI18nLanguage(nextLanguage);
  }
};

export const changeLanguage = async (language: Language) => {
  await changeI18nLanguage(language);
  await storage.setLanguage(language);
};

export default i18n;
