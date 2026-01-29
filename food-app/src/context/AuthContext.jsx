// src/context/AuthContext.jsx
import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    if (!email || !password) return false;

    const cleanEmail = email.trim().toLowerCase();
    const isAdmin = cleanEmail === "admin@gmail.com";

    const userObj = { email: cleanEmail, isAdmin };

    setUser(userObj);
    localStorage.setItem("user", JSON.stringify(userObj));

    console.log("Logged in user:", userObj);
    return true;
  };

  const signup = (email, password) => {
    if (!email || !password) return false;

    const cleanEmail = email.trim().toLowerCase();
    const isAdmin = cleanEmail === "admin@gmail.com";

    const userObj = { email: cleanEmail, isAdmin };

    setUser(userObj);
    localStorage.setItem("user", JSON.stringify(userObj));

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
