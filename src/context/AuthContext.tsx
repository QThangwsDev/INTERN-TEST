import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { User } from "../types/auth";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: { email: string; password: string }) => Promise<{
    success: boolean;
    message?: string;
  }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);
const AUTH_API = import.meta.env.VITE_AUTH_API;

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = Cookies.get("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = async ({ email, password }: { email: string; password: string }) => {
    setLoading(true);
    try {
      const usersRes = await axios.get(`${AUTH_API}/users`);
      const users = usersRes.data.users;

      const foundUser = users.find((u: User) => u.email === email);
      if (!foundUser) {
        return { success: false, message: "Invalid email" };
      }

      const res = await axios.post(`${AUTH_API}/auth/login`, {
        username: foundUser.username,
        password,
      });

      const userData = { ...res.data, role: "admin" };

      Cookies.set("user", JSON.stringify(userData), { expires: 1 });
      setUser(userData);

      return { success: true };
    } catch {
      return { success: false, message: "Invalid pass" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    Cookies.remove("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext)!;
