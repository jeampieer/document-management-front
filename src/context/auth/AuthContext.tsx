import { IUser } from "@/interfaces/users/user";
import { createContext } from "react";

interface ContextProps {
    isLoggedIn: boolean;
    user?: Partial<IUser>;
    login: (username:string, password:string) => Promise<boolean>;
    logout: () => void;
}

export const AuthContext = createContext({} as ContextProps)