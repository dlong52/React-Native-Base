import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useTranslation } from "react-i18next";

import { showError } from "@/helpers/toast";
import { storage } from "@/helpers/storage";
import { initLanguage } from "@/i18n/config";
import { Profile } from "@/interfaces/user";
import httpService from "@/services/httpService";
import AuthService from "@/services/modules/auth";

export interface LoginParams {
  username: string;
  password: string;
  onSuccess?: () => void;
}

interface AuthenticationContextI {
  /** True while the login request is in flight */
  loading: boolean;
  /** True while token/user/language are being restored on app start */
  isBootstrapping: boolean;
  isLogged: boolean;
  user: Profile | undefined;
  login: (params: LoginParams) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthenticationContext = createContext<AuthenticationContextI>({
  loading: false,
  isBootstrapping: true,
  isLogged: false,
  user: undefined,
  login: async () => {},
  logout: async () => {},
});

export const useAuth = () => useContext(AuthenticationContext);

const AuthenticationProvider = ({ children }: { children: React.ReactNode }) => {
  const { t } = useTranslation();
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<Profile | undefined>(undefined);
  const [isLogging, setIsLogging] = useState(false);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  // Restore session (token, user) and language on app start
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const [storedToken, storedUser] = await Promise.all([
          storage.getToken(),
          storage.getUser<Profile>(),
          initLanguage().catch(() => undefined),
        ]);

        if (!mounted) return;

        httpService.setToken(storedToken);
        setToken(storedToken);
        setUser(storedUser ?? undefined);
      } finally {
        if (mounted) {
          setIsBootstrapping(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const logout = useCallback(async () => {
    await httpService.clearStorage();
    setToken(null);
    setUser(undefined);
  }, []);

  // Log out automatically when an authenticated request returns 401
  useEffect(() => {
    httpService.setUnauthorizedHandler(() => {
      showError(t("auth.sessionExpired"));
      void logout();
    });

    return () => httpService.setUnauthorizedHandler(null);
  }, [logout, t]);

  const login = useCallback(async ({ username, password, onSuccess }: LoginParams) => {
    try {
      setIsLogging(true);

      const response = await AuthService.login({ username, password });
      const payload = response?.data?.data;
      const accessToken = payload?.access_token;
      const admin = payload?.admin;

      if (!accessToken) {
        throw new Error("Missing access_token in login response");
      }

      await httpService.saveToken(accessToken);
      await storage.setUser(admin);

      setToken(accessToken);
      setUser(admin);
      onSuccess?.();
    } catch (error) {
      showError(error);
    } finally {
      setIsLogging(false);
    }
  }, []);

  const value = useMemo<AuthenticationContextI>(
    () => ({
      loading: isLogging,
      isBootstrapping,
      isLogged: Boolean(token),
      user,
      login,
      logout,
    }),
    [isLogging, isBootstrapping, token, user, login, logout],
  );

  return (
    <AuthenticationContext.Provider value={value}>
      {children}
    </AuthenticationContext.Provider>
  );
};

export default AuthenticationProvider;
