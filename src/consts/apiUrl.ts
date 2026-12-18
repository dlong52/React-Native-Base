const ROOT_URL = process.env.EXPO_PUBLIC_API_URL ?? "";

export const apiUrl = {
  LOGIN: `${ROOT_URL}/auth/login`,
  USER_INFO: `${ROOT_URL}/auth/me`,
};
