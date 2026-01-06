// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";

// Create context
export const AuthContext = createContext();

// ✅ Named export: AuthProvider
export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(
    JSON.parse(localStorage.getItem("chat-user")) || null
  );

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Named export: useAuthContext hook
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthContext must be used inside AuthProvider");
  return context;
};
