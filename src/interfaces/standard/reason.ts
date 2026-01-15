import { IBase } from "../general";

export interface IReason extends IBase {
    name: string;
    state: boolean;
}

export interface IReasonDB extends IBase {
    name: string;
    state: boolean;
}
