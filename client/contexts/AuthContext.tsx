import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AuthUser, LoginRequest, SignupRequest } from "@shared/api";
import {
  clearStoredToken,
  clearStoredUser,
  getMeApi,
  getStoredToken,
  getStoredUser,
  loginApi,
  setStoredToken,
  setStoredUser,
  signupApi,
} from "@/lib/api";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (payload: LoginRequest) => Promise<void>;
  signup: (payload: SignupRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser());
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    const storedUser = getStoredUser();

    if (!token || !storedUser) {
      setIsInitializing(false);
      return;
    }

    getMeApi()
      .then(({ user: me }) => {
        setUser(me);
        setStoredUser(me);
      })
      .catch(() => {
        clearStoredToken();
        clearStoredUser();
        setUser(null);
      })
      .finally(() => setIsInitializing(false));
  }, []);

  const login = async (payload: LoginRequest) => {
    const response = await loginApi(payload);
    setStoredToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
  };

  const signup = async (payload: SignupRequest) => {
    const response = await signupApi(payload);
    setStoredToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
  };

  const logout = () => {
    clearStoredToken();
    clearStoredUser();
    setUser(null);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isInitializing,
      login,
      signup,
      logout,
    }),
    [user, isInitializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
