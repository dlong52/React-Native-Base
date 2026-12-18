import { SelectOption } from "@/interfaces/common";

export const isPromise = (value: any): value is Promise<any> => {
  return Boolean(value && typeof value.then === "function");
};

export const isNumeric = (n: unknown): n is number => {
  return (
    n !== "" &&
    n !== undefined &&
    n !== null &&
    !isNaN(parseFloat(n as string)) &&
    isFinite(n as number)
  );
};

export const localeNumber = (
  value: number | string,
  options?: Intl.NumberFormatOptions,
) => {
  return isNumeric(value)
    ? Number(value).toLocaleString("en-US", { maximumFractionDigits: 10, ...options })
    : 0;
};

export const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) {
    return "0 Byte";
  }
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

export const parseJsonString = (input: any) => {
  if (typeof input !== "string") {
    return input;
  }
  try {
    return JSON.parse(input);
  } catch {
    return input;
  }
};

export const convertToFormSelect = (
  list: any[],
  fieldForLabel: string | undefined = undefined,
  fieldForValue: string | undefined = undefined,
  noneOption = false,
): SelectOption[] => {
  if (!fieldForLabel || !fieldForValue) {
    return list.map((item) => ({ label: item, value: item }));
  }

  const options = list.map((item) => ({
    ...item,
    label: item[fieldForLabel] ?? "None",
    value: item[fieldForValue] ?? "",
  }));

  return noneOption ? [{ label: "None", value: "" }, ...options] : options;
};

export const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

export const getInitials = (name?: string) => {
  const initials = (name || "")
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return initials || "U";
};
