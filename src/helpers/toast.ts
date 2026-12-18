import { isString } from "lodash";
import Toast from "react-native-toast-message";

export interface AppToastOptions {
  /** Title displayed on the first line. When provided, the message becomes the description. */
  title?: string;
  visibilityTime?: number;
}

const show = (
  type: "success" | "error" | "info",
  message: string,
  options?: AppToastOptions,
) => {
  if (options?.title) {
    Toast.show({
      type,
      text1: options.title,
      text2: message,
      visibilityTime: options.visibilityTime,
    });
    return;
  }

  Toast.show({
    type,
    text1: message,
    visibilityTime: options?.visibilityTime,
  });
};

export const showSuccess = (message: unknown, options?: AppToastOptions) => {
  show("success", isString(message) ? message : "Success", options);
};

export const showInfo = (message: unknown, options?: AppToastOptions) => {
  show("info", isString(message) ? message : "Info", options);
};

/**
 * Show an error toast from an axios error, a plain string or any Error object.
 * Mirrors the behaviour of the React JS base `showError` helper.
 */
export const showError = (error: any, options?: AppToastOptions) => {
  if (error?.ignoreShowMessage || error?.isCanceled || error === "canceled") {
    return;
  }

  const data = error?.response?.data;
  let message: string | undefined;

  if (data?.message !== undefined) {
    message = isString(data.message) ? data.message : JSON.stringify(data.message);
  } else if (data?.errors !== undefined) {
    message = isString(data.errors) ? data.errors : JSON.stringify(data.errors);
  } else if (data?.title !== undefined) {
    message = isString(data.title) ? data.title : JSON.stringify(data.title);
  } else if (isString(error)) {
    message = error;
  } else if (isString(error?.message)) {
    message = error.message;
  }

  show("error", message || "Something went wrong", options);
};
