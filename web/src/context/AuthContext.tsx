import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { clearGame } from "@/lib/savedGame";
import { getJson, removeItem, setJson } from "@/lib/storage";
import type { AuthUser, LoginResponse } from "@/services/auth";
import {
  ACCESS_KEY,
  clearTokens,
  getAccessToken,
  setSessionExpiredListener,
  storeTokens,
} from "@/services/session";

const USER_KEY = "authUser";

interface AuthContextValue {
  user: AuthUser | null;
  /** A sessão caiu sozinha: a tela de login explica por quê. */
  sessionExpired: boolean;
  signIn: (session: LoginResponse) => void;
  signOut: () => void;
  updateUser: (partial: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    getAccessToken() ? getJson<AuthUser>(USER_KEY) : null
  );
  const [sessionExpired, setSessionExpired] = useState(false);

  const signIn = useCallback((session: LoginResponse) => {
    storeTokens(session.access, session.refresh);
    setJson(USER_KEY, session.user);
    setSessionExpired(false);
    setUser(session.user);
  }, []);

  const signOut = useCallback(() => {
    clearTokens();
    removeItem(USER_KEY);
    clearGame();
    setUser(null);
  }, []);

  const updateUser = useCallback((partial: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...partial };
      setJson(USER_KEY, next);
      return next;
    });
  }, []);

  useEffect(() => {
    setSessionExpiredListener(() => {
      setSessionExpired(true);
      setUser(null);
    });
    // Entrar ou sair em outra aba vale para esta também.
    const onStorage = (e: StorageEvent) => {
      if (e.key === USER_KEY || (e.key === ACCESS_KEY && !e.newValue)) {
        setUser(getAccessToken() ? getJson<AuthUser>(USER_KEY) : null);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      setSessionExpiredListener(() => {});
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const value = useMemo(
    () => ({ user, sessionExpired, signIn, signOut, updateUser }),
    [user, sessionExpired, signIn, signOut, updateUser]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth fora do AuthProvider");
  return value;
}
