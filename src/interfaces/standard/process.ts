import { IBase } from "../general";
import { ITeam, ITeamDB } from "../users";

export interface IProcess extends IBase {
    name: string;
    numberDaysReview?: number;
    isFirst: boolean;
    isLast: boolean;
    order?: number;
    team?: number;
    teamModel?: ITeam;
    state: boolean;
}

export interface IProcessDB extends IBase {
    name: string;
    number_days_review?: number;
    is_first: boolean;
    is_last: boolean;
    order?: number;
    team?: number;
    team_model?: ITeamDB;
    state: boolean;
}
