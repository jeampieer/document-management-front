import { IBase } from "../general";

export interface IStandardList extends IBase {
    name: string;
    state: boolean;
}

export interface IStandardListDB extends IBase {
    name: string;
    state: boolean;
}
