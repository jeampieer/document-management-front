import { UserFormatter } from "../users";
import { IStandardUser, IStandardUserDB } from "@/interfaces/standard";
import { StandardFormatter } from "./standard";

export class StandardDocumentUserFormatter {
    static fromDB(modelDB: IStandardUserDB, index?: number): IStandardUser {
        return {
            id: modelDB.id,
            key: modelDB.id,
            order: modelDB.order,
            standard: modelDB.standard,
            standardModel:
                modelDB.standard_model &&
                StandardFormatter.fromDB(modelDB.standard_model),
            user: modelDB.user,
            userModel:
                modelDB.user_model && UserFormatter.fromDB(modelDB.user_model),
            observations: modelDB.observations,
            status: modelDB.status,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IStandardUser>): Partial<IStandardUserDB> {
        return {
            order: model.order,
            standard: model.standard,
            user: model.user,
            observations: model.observations,
            status: model.status,
            state: model.state,
        };
    }
}
