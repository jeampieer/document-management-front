import { IBase } from "../general";
import { IUser, IUserDB } from "../users";
import { IStandard, IStandardDB } from "./standard";

export type StatusDocumentUser = "ACEPTADO" | "PENDIENTE" | "RECHAZADO";

export interface IStandardUser extends IBase {
    order?: number;
    standard: number;
    standardModel?: IStandard;
    user: number;
    userModel?: IUser;
    observations?: string;
    status: StatusDocumentUser;
    state: boolean;
}

export interface IStandardUserDB extends IBase {
    order?: number;
    standard: number;
    standard_model?: IStandardDB;
    user: number;
    user_model?: IUserDB;
    observations?: string;
    status: StatusDocumentUser;
    state: boolean;
}
