import { userRoles } from "@/interfaces/users";

interface RoleBasedPath {
    path: string;
    roles: userRoles[];
}

const allRoles: userRoles[] = [
    "ADMIN",
    "WORKER",
    "STAFF",
    "SUPERVISOR",
    "COORDINADOR",
];

// Lista de rutas con los roles permitidos
export const roleBasedPaths: RoleBasedPath[] = [
    { path: "/", roles: allRoles },
    { path: "/login", roles: allRoles },
    { path: "/404", roles: allRoles },
    { path: "/api", roles: allRoles },
    /* users */
    { path: "/users", roles: ["ADMIN"] },
    { path: "/users/areas", roles: ["ADMIN"] },
    { path: "/users/assign-teams", roles: ["ADMIN"] },
    { path: "/edit/:id*", roles: ["ADMIN"] },
    { path: "/notifications", roles: ["ADMIN"] },
    { path: "/users/teams", roles: ["ADMIN"] },
    /* documents */
    { path: "/documents", roles: ["ADMIN"] },
    /* standard */
    { path: "/standard", roles: ["ADMIN", "WORKER", "STAFF"] },
    { path: "/standard/add", roles: ["ADMIN", "WORKER", "STAFF"] },
    { path: "/standard/edit", roles: ["ADMIN", "WORKER", "STAFF"] },
    /* protocols */
    { path: "/protocols", roles: ["ADMIN", "WORKER", "STAFF"] },
    { path: "/protocols/add", roles: ["ADMIN", "WORKER", "STAFF"] },
    { path: "/protocols/edit", roles: ["ADMIN", "WORKER", "STAFF"] },
    // Agrega más rutas según sea necesario
];
