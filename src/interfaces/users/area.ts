import { IBase } from "../general";

export interface IArea extends IBase {
    name: string;
    state: boolean;
}

export interface IAreaDB extends IBase {
    name: string;
    state: boolean;
}
