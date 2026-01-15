import { IBase } from "../general";

export interface ITeam extends IBase {
    name: string;
    state: boolean;
}

export interface ITeamDB extends IBase {
    name: string;
    state: boolean;
}
