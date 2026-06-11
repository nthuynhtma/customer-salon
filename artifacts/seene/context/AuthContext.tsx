import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

import { DemoAccount } from "@/constants/mockData";

type AuthContextType = {
  user: DemoAccount | null;
  isLoading: boolean;
  login: (account: DemoAccount) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => {},
  logout: async () => {},
});

const STORAGE_KEY = "@seene_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => {
        if (json) setUser(JSON.parse(json));
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (account: DemoAccount) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(account));
    setUser(account);
  };

  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
