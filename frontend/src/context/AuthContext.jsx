import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch, login as apiLogin, logoutLocal } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("compta_token");
    if (!token) {
      setLoading(false);
      return;
    }

    apiFetch("/auth/me")
      .then(setUser)
      .catch(() => logoutLocal())
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password, shortSession = false) {
    const loggedUser = await apiLogin(email, password, shortSession);
    setUser(loggedUser);
    return loggedUser;
  }

  function logout() {
    logoutLocal();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
