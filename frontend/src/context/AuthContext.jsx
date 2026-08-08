import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
const [user, setUser] = useState(undefined);

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setUser({
        token,
      });
    } else{
      setUser(null);
    }

  }, []);

  const login = (token) => {

    localStorage.setItem("token", token);

    setUser({
      token,
    });
  };

  const logout = () => {

    localStorage.removeItem("token");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}