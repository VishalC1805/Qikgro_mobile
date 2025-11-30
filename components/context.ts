import { createContext } from "react";

interface AuthContextType {
  signIn: (user: any) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
