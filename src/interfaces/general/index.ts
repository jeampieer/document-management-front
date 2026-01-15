import { userRoles } from "../users/user";

export interface IBase {
    n?: number | string;
    key?: number | string;

    // fields of DB
    id: number;
    created: Date;
    modified: Date;
}
export interface IBaseDB {
    id: number;

    created: Date;
    modified: Date;
}

export interface IPayload {
    token_type: string;
    exp: number;
    iat: number;
    jti: string;
    user_id: number;
    user_role: userRoles;
    user_team: number;
}

export interface ITypes {
    id: number | string;
    name: string;
    description?: string;
}

export interface IButtonProps {
    icon?: React.ReactNode;
    shape: "round" | "circle" | "default";
    onClick?: () => any;
    content?: string;
}
