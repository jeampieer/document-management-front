import axios from "axios";
import { useRouter } from "next/router";
import { ReactNode, useEffect, useReducer } from "react";
import { isValidToken } from "../../utils/jwt";
import { AuthContext, authReducer } from "./index";
import { deleteToken, getToken, setToken } from "@/helpers/auth/auth-helpers";
import { IUser } from "@/interfaces/users/user";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";

export interface AuthState {
    isLoggedIn: boolean;
    isAdmin: boolean;
    user?: Partial<IUser>;
}

const AUTH_INITIAL_STATE: AuthState = {
    isLoggedIn: false,
    isAdmin: false,
    user: undefined,
};

type AuthProviderProps = {
    children?: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [state, dispatch] = useReducer(authReducer, AUTH_INITIAL_STATE);
    const { get: getUser } = useAxiosUsers();
    const router = useRouter();

    useEffect(() => {
        checkToken();
    }, []);

    const checkToken = async () => {
        console.log("start success CheckToken");
        if (!getToken()) {
            dispatch({ type: "[Auth] - Logout" });
            return;
        }
        try {
            const response = await axios.post("/auth/verify/", {
                token: getToken(),
            });
            const payload = await isValidToken(getToken() || "");
            // Establecer usuario completo en el proveedor global
            const { user, status } = await getUser(payload.user_id);
            dispatch({
                type: "[Auth] - Verify",
                payload,
                user: status == 200 ? user : undefined,
            });
            console.log("end success CheckToken");
        } catch (error) {
            console.log(error);
            logout();
        }
    };

    const login = async (
        username: string,
        password: string
    ): Promise<boolean> => {
        console.log("Start Login");
        try {
            const { data } = await axios.post("/auth/", {
                username,
                password,
            });
            const { access } = data;
            const payload = await isValidToken(access);
            if (!access) throw new Error("No se obtuvo el token access");
            setToken(access);
            // Establecer usuario completo en el proveedor global
            const { user, status } = await getUser(payload.user_id);
            dispatch({
                type: "[Auth] - Login",
                payload,
                user: status == 200 ? user : undefined,
            });
            console.log("End success Login");
            return true;
        } catch (error) {
            console.log("ERROR", error);
            return false;
        }
    };

    const logout = () => {
        console.log(" start Logout");
        deleteToken();
        try {
            dispatch({ type: "[Auth] - Logout" });
            console.log("end success Logout");
            router.replace("/login");
        } catch (error) {
            console.log(error);
        }
        router.replace("/login");
    };

    return (
        <AuthContext.Provider
            value={{
                ...state,

                // Methods
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
