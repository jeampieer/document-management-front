import { IStandardListUser, IStandardListUserDB } from "@/interfaces/standard";
import { UserFormatter } from "../users";
import { StandardListFormatter } from "./standardList";

export class StandardListUserFormatter {
    static fromDB(modelDB: IStandardListUserDB, index?: number): IStandardListUser {
        return {
            id: modelDB.id,
            key: modelDB.id,
            standardList : modelDB.standard_list,
            user:modelDB.user,
            userModel: modelDB.user_model && UserFormatter.fromDB(modelDB.user_model),
            standardListModel: modelDB.standard_list_model && StandardListFormatter.fromDB(modelDB.standard_list_model),
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IStandardListUser>): Partial<IStandardListUserDB> {
        return {
            user: model.user,
            standard_list: model.standardList,
            state: model.state,
        };
    }
}
