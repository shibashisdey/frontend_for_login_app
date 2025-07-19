// src/context/AuthContext.js
import { createContext, useState, useEffect } from "react";
import { refreshToken as apiRefreshToken } from "../api/auth";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    const roles = JSON.parse(localStorage.getItem("roles") || "[]");
    return { accessToken, refreshToken, roles };
  });

  // Optionally, implement auto-refresh logic here

  const login = (accessToken, refreshToken, roles) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("roles", JSON.stringify(roles));
    setAuth({ accessToken, refreshToken, roles });
  };

  const logout = () => {
    localStorage.clear();
    setAuth({ accessToken: null, refreshToken: null, roles: [] });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
}