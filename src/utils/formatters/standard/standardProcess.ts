import {
    IStandardProcess,
    IStandardProcessDB,
} from "@/interfaces/standard/standardProcess";
import { StandardFormatter } from "./standard";
import { ProcessFormatter } from "./process";
import { UserFormatter } from "../users";

export class StandardProcessFormatter {
    static fromDB(
        modelDB: IStandardProcessDB,
        index?: number
    ): IStandardProcess {
        return {
            id: modelDB.id,
            key: modelDB.id,
            standard: modelDB.standard,
            standardModel:
                modelDB.standard_model &&
                StandardFormatter.fromDB(modelDB.standard_model),
            process: modelDB.process,
            processModel:
                modelDB.process_model &&
                ProcessFormatter.fromDB(modelDB.process_model),
            reviewBy: modelDB.review_by,
            reviewByModel:
                modelDB.review_by_model &&
                UserFormatter.fromDB(modelDB.review_by_model),
            observations: modelDB.observations,
            startDate: modelDB.start_date,
            endDate: modelDB.end_date,
            status: modelDB.status,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IStandardProcess>): Partial<IStandardProcessDB> {
        return {
            standard: model.standard,
            process: model.process,
            review_by: model.reviewBy,
            observations: model.observations,
            start_date: model.startDate,
            end_date: model.endDate,
            status: model.status,
            state: model.state,
        };
    }
}
