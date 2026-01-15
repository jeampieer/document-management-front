import { NextRequest } from "next/server";
import { isValidToken } from "../jwt";
import { TOKEN_KEY } from "@/helpers/auth/auth-helpers";

export const getTokenFromRequest = (
    request: NextRequest
): string | undefined => {
    return request.cookies.get(TOKEN_KEY)?.value;
};

export const redirectTo = (url: string, request: NextRequest): URL => {
    const redirectURL = new URL(url, request.url);
    redirectURL.searchParams.set("p", request.nextUrl.pathname);
    return redirectURL;
};

export const validateToken = async (token: string): Promise<any | null> => {
    try {
        const payload = await isValidToken(token);
        return payload;
    } catch (error) {
        console.log("Error validating token:", error);
        return null;
    }
};
