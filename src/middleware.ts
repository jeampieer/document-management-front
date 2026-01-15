import { NextResponse, NextFetchEvent, NextRequest } from "next/server";

export async function middleware(request: NextRequest, ev: NextFetchEvent) {
    /* // Obtiene el token de las cookies
    const token = getTokenFromRequest(request);

    // URL de redirección para login
    const loginURL = redirectTo("/login", request);
    // URL de redirección para el índice
    const indexURL = new URL("/", request.url);

    console.log("Current pathname:", request.nextUrl.pathname);
    console.log("Token from request cookies:", token);

    // Rutas públicas que no requieren autenticación
    const publicPaths = ["/login"];
    if (publicPaths.some((path) => request.nextUrl.pathname.startsWith(path))) {
        if (!token) {
            console.log("No token found, proceeding to public path");
            return NextResponse.next();
        }
        const payload = await validateToken(token);
        if (payload) {
            console.log("Token is valid, redirecting to index");
            return NextResponse.redirect(indexURL);
        }
        console.log("Token is invalid, proceeding to public path");
        return NextResponse.next();
    }

    // Rutas privadas que requieren autenticación
    if (!token) {
        console.log("No token found, redirecting to login");
        return NextResponse.redirect(loginURL);
    }

    const payload = await validateToken(token);
    if (!payload) {
        console.log("Token is invalid, redirecting to login");
        return NextResponse.redirect(loginURL);
    }

    const userRole = payload.user_role; // Obtiene el rol del usuario desde el payload del token
    const currentPathConfig = roleBasedPaths.find((pathConfig) =>
        new RegExp(`^${pathConfig.path.replace(/:[^\s/]+/g, ".*")}$`).test(
            request.nextUrl.pathname
        )
    );

    // Verifica si el rol del usuario está permitido para la ruta actual
    if (currentPathConfig && !currentPathConfig.roles.includes(userRole)) {
        console.log(`User role ${userRole} not allowed for this path, redirecting to index`);
        return NextResponse.redirect(indexURL);
    }

    console.log("Token is valid, user role is allowed, proceeding");
    return NextResponse.next(); */
}

export const config = {
    matcher: [
        /* "/",
        "/login",
        "/404",
        "/api",
        // users
        "/users",
        "/users/areas",
        "/users/assign-teams",
        "/users/companies",
        "/users/drivers",
        "/edit/:id*",
        "/notifications",
        "/users/teams",
        // vehicles
        "/vehicles",
        "/vehicles/types",
        // documents
        "/documents",
        // pic
        "/pic",
        "/pic/add",
        "/pic/add/revalidation",
        "/pic/edit", */
    ],
};
