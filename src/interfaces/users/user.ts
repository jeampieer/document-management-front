import { IBase } from "../general";
import { IArea, IAreaDB } from "./area";
import { ITeam, ITeamDB } from "./team";

export type userRoles =
    | "ADMIN"
    | "WORKER"
    | "STAFF"
    | "SUPERVISOR"
    | "COORDINADOR";

export interface IUser extends IBase {
    username: string;
    password?: string;
    email?: string;
    dni?: string;
    firstName?: string;
    lastName?: string;
    middleName?: string;
    avatar?: string;
    phone?: string;
    address?: string;
    role: userRoles;
    area?: number;
    areaModel?: IArea;
    age?: number;
    team?: number | null;
    teamModel?: ITeam;
    position?: string;
    bornDate?: string;
    isSuperUser: boolean;
    isStaff: boolean;
    isActive: boolean;
    state: boolean;
}

export interface IUserDB extends IBase {
    username: string;
    password?: string;
    email?: string;
    dni?: string;
    first_name?: string;
    last_name?: string;
    middle_name?: string;
    avatar?: string;
    phone?: string;
    address?: string;
    role: userRoles;
    area?: number;
    age?: number;
    area_model?: IAreaDB;
    team?: number | null;
    team_model?: ITeamDB;
    position?: string;
    born_date?: string;
    is_superuser: boolean;
    is_staff: boolean;
    is_active: boolean;
    state: boolean;
}
