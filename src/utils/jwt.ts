import { jwtVerify, importPKCS8, JWTPayload } from "jose";
import axios from "axios";
import { IPayload } from "@/interfaces/general";
import { userRoles } from "@/interfaces/users/user";

export const isValidToken = (
    token: string,
    backend = false
): Promise<IPayload> => {
    let SECRET = process.env.NEXT_PUBLIC_SECRET_KEY;
    if (backend) {
        SECRET = process.env.SECRET_KEY;
    }

    if (!SECRET) {
        throw new Error("No hay semilla de JWT - Revisar variables de entorno");
    }

    if (token.length <= 10) {
        return Promise.reject("JWT no es válido < 10");
    }

    return new Promise(async (resolve, reject) => {
        try {
            const response = await jwtVerify(
                token,
                new TextEncoder().encode(SECRET)
            );

            const {
                token_type,
                exp,
                iat,
                jti,
                user_id,
                user_role,
                user_team,
            } = response.payload;
            const payload: IPayload = {
                token_type: token_type as string,
                exp: exp as number,
                iat: iat as number,
                jti: jti as string,
                user_id: user_id as number,
                user_role: user_role as userRoles,
                user_team: user_team as number,
            };
            resolve(payload);
        } catch (error) {
            console.log("Error-token", error);
            reject("JWT no es válido");
        }
    });
};

export const isValidTokenAPI = async (token: string) => {
    try {
        const response = await axios.get("/auth/verify/");
        console.log("Response", response);
        const { user } = response.data.data;
        return user;
    } catch (error) {
        console.log(error);
        return undefined;
    }
};
