import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { isValidToken } from "../jwt";
import { TOKEN_KEY } from "@/helpers/auth/auth-helpers";
import { roleBasedPaths } from "./variables";

export const getTokenFromRequest = (
    context: GetServerSidePropsContext
): string | undefined => {
    return context.req.cookies[TOKEN_KEY];
};

export const redirectTo = (
    url: string,
    context: GetServerSidePropsContext
): GetServerSidePropsResult<any> => {
    return {
        redirect: {
            destination: `${url}?p=${context.resolvedUrl}`,
            permanent: false,
        },
    };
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

export const withAuth = async (
    context: GetServerSidePropsContext
): Promise<GetServerSidePropsResult<any>> => {
    const token = getTokenFromRequest(context);
    const loginURL = redirectTo("/login", context);

    // Public paths that do not require authentication
    const publicPaths = ["/login"];
    if (publicPaths.some((path) => context.resolvedUrl.startsWith(path))) {
        if (!token) {
            return { props: {} };
        }
        const payload = await validateToken(token);
        if (payload) {
            return {
                redirect: {
                    destination: "/",
                    permanent: false,
                },
            };
        }
        return { props: {} };
    }

    // Private paths that require authentication
    if (!token) {
        return loginURL;
    }

    const payload = await validateToken(token);
    if (!payload) {
        return loginURL;
    }

    const userRole = payload.user_role; // Get user role from token payload
    const currentPathConfig = roleBasedPaths.find((pathConfig) =>
        new RegExp(`^${pathConfig.path.replace(/:[^\s/]+/g, ".*")}$`).test(
            context.resolvedUrl
        )
    );

    // Check if user role is allowed for the current path
    if (currentPathConfig && !currentPathConfig.roles.includes(userRole)) {
        return {
            redirect: {
                destination: "/",
                permanent: false,
            },
        };
    }

    return {
        props: {
            user: payload,
        },
    };
};
