import { useMemo } from "react";
import { useTranslation } from "react-i18next";

const useFormatCurrency = (currency = "EUR") => {
  const { i18n } = useTranslation();

  const formatter = useMemo(() => {
    const locale = i18n.language === "vn" ? "vi-VN" : "en-US";

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  }, [currency, i18n.language]);

  return formatter;
};

export default useFormatCurrency;
