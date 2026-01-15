import { IBase } from "../general";
import { IDocument, IDocumentDB } from "../documents";
import { IStandard, IStandardDB } from "./standard";
import { IUser, IUserDB } from "../users";

export type StatusStandardDocument =
    | "ACEPTADO"
    | "PENDIENTE"
    | "OBSERVADO"
    | "RECHAZADO";

export interface IStandardDocument extends IBase {
    name?: string;
    standard: number;
    standardModel?: IStandard;
    formatAttachment?: string;
    attachmentObservedReviewer?: string;
    attachmentObservedApprover?: string;
    attachmentCompleted?: string;
    formatAttachmentName?: string;
    statusByElaborator: StatusStandardDocument; // Estado asignado por el "Elaborador"
    statusByReviewer: StatusStandardDocument;
    statusByApprover: StatusStandardDocument;
    observationByElaborator?: string; // Observaciones por parte del "Elaborador"
    observationByReviewer?: string;
    observationByApprover?: string;
    elaboratorBy?: number;
    elaboratorByModel?: IUser;
    reviewBy?: number;
    reviewByModel?: IUser;
    approverBy?: number;
    approverByModel?: IUser;
    type: boolean;
    state: boolean;
}

export interface IStandardDocumentDB extends IBase {
    name?: string;
    standard: number;
    standard_model?: IStandardDB;
    format_attachment?: string;
    attachment_observed_reviewer?: string;
    attachment_observed_approver?: string;
    attachment_completed?: string;
    format_attachment_name?: string;
    status_by_elaborator: StatusStandardDocument; // Estado asignado por el "Elaboración"
    status_by_reviewer: StatusStandardDocument;
    status_by_approver: StatusStandardDocument;
    observation_by_elaborator?: string;
    observation_by_reviewer?: string;
    observation_by_approver?: string;
    elaborator_by?: number;
    elaborator_by_model?: IUserDB;
    review_by?: number;
    review_by_model?: IUserDB;
    approver_by?: number;
    approver_by_model?: IUserDB;
    type: boolean;
    state: boolean;
}
