import { IBase } from "../general";
import { IUser, IUserDB } from "../users";
import { IStandardList, IStandardListDB } from "./standardList";

export interface IStandardListUser extends IBase {

    standardList: number;
    standardListModel?: IStandardList;
    user: number;
    userModel?: IUser;
    state: boolean;
}

export interface IStandardListUserDB extends IBase {
    standard_list: number;
    standard_list_model?: IStandardListDB;
    user: number;
    user_model?: IUserDB;
    state: boolean;
}
