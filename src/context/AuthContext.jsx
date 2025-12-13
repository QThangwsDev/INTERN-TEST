import { createContext, useState, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [loading, setLoading] = useState(false);

  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      const usersRes = await axios.get("https://dummyjson.com/users");
      const users = usersRes.data.users;

      const foundUser = users.find(
        (u) => u.email.toLowerCase().trim() === email.toLowerCase().trim()
      );

      if (!foundUser) {
        return { success: false, message: "Email không tồn tại" };
      }

      const loginRes = await axios.post("https://dummyjson.com/auth/login", {
        username: foundUser.username,
        password: password,
      });

      const userData = loginRes.data;

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", userData.token);
      if (userData.refreshToken) {
        localStorage.setItem("refreshToken", userData.refreshToken);
      }

      return { success: true, user: userData };
    } catch (err) {
      const message =
        err.response?.data?.message || "Sai mật khẩu hoặc tài khoản không hợp lệ";
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loading, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);