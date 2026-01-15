import { IBase } from "../general";
import { IStandard, IStandardDB } from "./standard";
import { IProcess, IProcessDB } from "./process";
import { IUser, IUserDB } from "../users";

export type StatusProcess = "ACEPTADO" | "PENDIENTE" | "OBSERVADO";

// export type StatusProcess = 'process' | 'wait' | 'done';

export interface IStandardProcess extends IBase {
    standard: number;
    standardModel?: IStandard;
    process: number;
    processModel?: IProcess;
    reviewBy?: number;
    reviewByModel?: IUser;
    observations?: string;
    startDate?: string;
    endDate?: string;
    status: StatusProcess;
    state: boolean;
}

export interface IStandardProcessDB extends IBase {
    standard: number;
    standard_model?: IStandardDB;
    process: number;
    process_model?: IProcessDB;
    review_by?: number;
    review_by_model?: IUserDB;
    observations?: string;
    start_date?: string;
    end_date?: string;
    status: StatusProcess;
    state: boolean;
}
