import { createContext, useState, useEffect, useContext } from "react";
import { refreshToken as apiRefreshToken } from "../api/auth";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    const roles = JSON.parse(localStorage.getItem("roles") || "[]");
    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");
    return { accessToken, refreshToken, roles, name, email };
  });

  // Auto refresh access token every 10 minutes (adjust as needed)
  useEffect(() => {
    if (!auth.refreshToken) return;

    const interval = setInterval(async () => {
      try {
        const data = await apiRefreshToken(auth.refreshToken);
        if (data.accessToken) {
          localStorage.setItem("accessToken", data.accessToken);
          setAuth(prev => ({ ...prev, accessToken: data.accessToken }));
        }
      } catch (error) {
        console.error("Token refresh failed", error);
        // Optional: log out user if refresh fails
        // logout();
      }
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, [auth.refreshToken]);

  const login = (accessToken, refreshToken, roles, name, email) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("roles", JSON.stringify(roles));
    localStorage.setItem("name", name || ''); // Store name
    localStorage.setItem("email", email || ''); // Store email
    setAuth({ accessToken, refreshToken, roles, name, email });
  };

  const logout = async () => {
    try {
      // Uncomment and implement your API call for logout
      // await apiLogout(auth.refreshToken, auth.accessToken);
    } catch (error) {
      console.error("Logout API failed", error);
    }
    localStorage.clear();
    setAuth({ accessToken: null, refreshToken: null, roles: [] });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return {
    user: context.accessToken ? { ...context, name: context.name || 'User', email: context.email || 'user@example.com', role: context.roles && context.roles.length > 0 ? context.roles[0] : null } : null, // Provide a default user object and role if accessToken exists
    login: context.login,
    logout: context.logout,
    accessToken: context.accessToken,
    refreshToken: context.refreshToken,
    roles: context.roles,
  };
};