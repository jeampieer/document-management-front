import { IPayload } from "@/interfaces/general";
import { AuthState } from "./";
import { IUser } from "@/interfaces/users";

type AuthActionType =
    | { type: "[Auth] - Login"; payload: IPayload; user?: IUser }
    | { type: "[Auth] - Logout" }
    | { type: "[Auth] - Verify"; payload: IPayload; user?: IUser };

export const authReducer = (
    state: AuthState,
    action: AuthActionType
): AuthState => {
    switch (action.type) {
        case "[Auth] - Login":
            return {
                ...state,
                isLoggedIn: true,
                isAdmin: action?.payload.user_role === "ADMIN",
                user: action.user
                    ? action.user
                    : {
                          id: action?.payload?.user_id,
                          role: action?.payload?.user_role,
                          //   company: action?.payload?.user_company,
                      },
            };
        case "[Auth] - Logout":
            return {
                ...state,
                isLoggedIn: false,
                user: undefined,
            };
        case "[Auth] - Verify":
            return {
                ...state,
                isLoggedIn: true,
                isAdmin: action?.payload.user_role === "ADMIN",
                user: action.user
                    ? action.user
                    : {
                          id: action?.payload?.user_id,
                          role: action?.payload?.user_role,
                          //   company: action?.payload?.user_company,
                      },
            };

        default:
            return state;
    }
};
