import { create, AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";

import { storage } from "@/helpers/storage";

/**
 * Singleton HTTP client.
 * - Automatically attaches the Bearer token to every request.
 * - Calls the registered unauthorized handler when an authenticated request returns 401.
 *
 * Token is kept in memory for synchronous access in interceptors and persisted with SecureStore.
 */
class HttpService {
  private axios: AxiosInstance;
  private token: string | null = null;
  private isHandlingUnauthorized = false;
  private unauthorizedHandler: (() => void) | null = null;

  constructor() {
    this.axios = create({
      baseURL: process.env.EXPO_PUBLIC_API_URL ?? "",
      timeout: 30000,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    // Request interceptor
    this.axios.interceptors.request.use((config) => {
      if (this.token && config.headers) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });

    // Response interceptor
    this.axios.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const status = error?.response?.status;
        // Only treat 401 as session expiry when a token exists (ignore failed login attempts).
        if (status === 401 && this.token && !this.isHandlingUnauthorized) {
          this.isHandlingUnauthorized = true;
          this.unauthorizedHandler?.();
          setTimeout(() => {
            this.isHandlingUnauthorized = false;
          }, 1500);
        }
        return Promise.reject(error);
      },
    );
  }

  setUnauthorizedHandler(handler: (() => void) | null) {
    this.unauthorizedHandler = handler;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  getToken() {
    return this.token ?? "";
  }

  async saveToken(token: string) {
    this.token = token;
    await storage.setToken(token);
  }

  async clearStorage() {
    this.token = null;
    await Promise.all([storage.removeToken(), storage.removeUser()]);
  }

  get<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.axios.get<T>(url, config);
  }

  post<T = any>(url: string, data?: unknown, config?: AxiosRequestConfig) {
    return this.axios.post<T>(url, data, config);
  }

  put<T = any>(url: string, data?: unknown, config?: AxiosRequestConfig) {
    return this.axios.put<T>(url, data, config);
  }

  patch<T = any>(url: string, data?: unknown, config?: AxiosRequestConfig) {
    return this.axios.patch<T>(url, data, config);
  }

  delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.axios.delete<T>(url, config);
  }
}

export default new HttpService();
