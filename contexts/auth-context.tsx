import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ApiUser,
  getApiErrorMessage,
  loginUser,
  registerUser,
} from "../services/simple-api";

export type AvatarId = "resistance" | "jedi" | "rebel" | "droid";

export type AvatarOption = {
  id: AvatarId;
  label: string;
  initials: string;
  backgroundColor: string;
  textColor: string;
};

export const avatarOptions: AvatarOption[] = [
  {
    id: "resistance",
    label: "Resistance pilot",
    initials: "RP",
    backgroundColor: "#DBEAFE",
    textColor: "#1D4ED8",
  },
  {
    id: "jedi",
    label: "Jedi archivist",
    initials: "JA",
    backgroundColor: "#DCFCE7",
    textColor: "#15803D",
  },
  {
    id: "rebel",
    label: "Rebel scout",
    initials: "RS",
    backgroundColor: "#FCE7F3",
    textColor: "#BE185D",
  },
  {
    id: "droid",
    label: "Droid operator",
    initials: "DO",
    backgroundColor: "#FEF3C7",
    textColor: "#B45309",
  },
];

export type AppUser = ApiUser & {
  avatarId: AvatarId;
};

type AuthCredentials = {
  name?: string;
  email: string;
  password: string;
};

type AuthSession = {
  user: AppUser;
  token: string;
};

type AuthContextData = {
  user: AppUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrating: boolean;
  isSubmitting: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  register: (credentials: Required<Pick<AuthCredentials, "name" | "email" | "password">>) => Promise<void>;
  logout: () => Promise<void>;
};

const AUTH_STORAGE_KEY = "@trab2:simple-api-auth";

const AuthContext = createContext<AuthContextData | undefined>(undefined);

function normalizeAvatar(userId: number) {
  const avatars = ["resistance", "jedi", "rebel", "droid"] as const;
  return avatars[Math.abs(userId) % avatars.length];
}

function toAppUser(user: ApiUser): AppUser {
  return {
    ...user,
    avatarId: normalizeAvatar(user.id),
  };
}

async function persistSession(session: AuthSession | null) {
  if (!session) {
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
    return;
  }

  await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function getAvatarOption(avatarId?: string) {
  return avatarOptions.find((avatar) => avatar.id === avatarId) ?? avatarOptions[0];
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isHydrating, setIsHydrating] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const saved = await AsyncStorage.getItem(AUTH_STORAGE_KEY);

        if (!saved || !isMounted) {
          return;
        }

        const session = JSON.parse(saved) as AuthSession;

        if (session?.token && session?.user) {
          setUser(session.user);
          setToken(session.token);
        }
      } catch {
        await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      } finally {
        if (isMounted) {
          setIsHydrating(false);
        }
      }
    }

    void restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async ({ email, password }: AuthCredentials) => {
    setIsSubmitting(true);

    try {
      const session = await loginUser({ email, password });
      const authSession: AuthSession = {
        user: toAppUser(session.user),
        token: session.jwt,
      };

      setUser(authSession.user);
      setToken(authSession.token);
      await persistSession(authSession);
    } catch (error) {
      throw new Error(getApiErrorMessage(error, "Nao foi possivel fazer login."));
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const register = useCallback(
    async ({ name, email, password }: Required<Pick<AuthCredentials, "name" | "email" | "password">>) => {
      setIsSubmitting(true);

      try {
        await registerUser({ name, email, password });
        const session = await loginUser({ email, password });
        const authSession: AuthSession = {
          user: toAppUser(session.user),
          token: session.jwt,
        };

        setUser(authSession.user);
        setToken(authSession.token);
        await persistSession(authSession);
      } catch (error) {
        throw new Error(getApiErrorMessage(error, "Nao foi possivel criar a conta."));
      } finally {
        setIsSubmitting(false);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setUser(null);
    setToken(null);
    await persistSession(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isHydrating,
      isSubmitting,
      login,
      register,
      logout,
    }),
    [isHydrating, isSubmitting, login, logout, register, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
