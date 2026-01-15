import { IBase } from "../general";
import { IArea, IAreaDB, IUser, IUserDB } from "../users";
import { IProcess, IProcessDB } from "./process";
import { IStandardList, IStandardListDB } from "./standardList";

export type Status =
    | "ACEPTADO"
    | "PENDIENTE"
    | "OBSERVADO"
    | "FINALIZADO"
    | "RECHAZADO";

export interface IStandard extends IBase {
    user: number;
    userModel?: IUser;
    standard?: number;
    standardModel?: IStandard;
    standardListName?: string;
    protocolStandardListName?: string;
    isProtocol: boolean;
    standardList: number;
    standardListModel?: IStandardList;
    createdBy: number;
    createdByModel?: IUser;
    reviewBy: number;
    reviewByModel?: IUser;
    area: number;
    areaModel?: IArea;
    process: number;
    processModel?: IProcess;
    status: Status;
    observations?: string;
    startDatetime?: string;
    datetimeProcess?: string;
    endDatetime?: string;
    state: boolean;

    startElaboration?: string; // Fecha de inicio de elaboración
    endElaboration?: string; // Fecha de fin de elaboración
    startRevision?: string; // Fecha de inicio de revisión
    endRevision?: string; // Fecha de fin de revisión
    startApproval?: string; // Fecha de inicio de aprobación
    endApproval?: string; // Fecha de fin de aprobación
}

export interface IStandardDB extends IBase {
    user: number;
    user_model?: IUserDB;
    standard?: number;
    standard_model?: IStandardDB;
    standard_list_name?: string;
    protocol_standard_list_name?: string;
    is_protocol: boolean;
    standard_list: number;
    standard_list_model?: IStandardListDB;
    created_by: number;
    created_by_model?: IUserDB;
    review_by: number;
    review_by_model?: IUserDB;
    area: number;
    area_model?: IAreaDB;
    process: number;
    process_model?: IProcessDB;
    status: Status;
    observations?: string;
    start_datetime?: string;
    datetime_process?: string;
    end_datetime?: string;
    state: boolean;

    start_elaboration?: string; // Fecha de inicio de elaboración
    end_elaboration?: string; // Fecha de fin de elaboración
    start_revision?: string; // Fecha de inicio de revisión
    end_revision?: string; // Fecha de fin de revisión
    start_approval?: string; // Fecha de inicio de aprobación
    end_approval?: string; // Fecha de fin de aprobación
}
