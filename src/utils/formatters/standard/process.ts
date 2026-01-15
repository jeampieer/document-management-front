import { IProcess, IProcessDB } from "@/interfaces/standard";
import { TeamFormatter } from "../users";

export class ProcessFormatter {
    static fromDB(modelDB: IProcessDB, index?: number): IProcess {
        return {
            id: modelDB.id,
            key: modelDB.id,
            name: modelDB.name,
            numberDaysReview: modelDB.number_days_review,
            isFirst: modelDB.is_first,
            isLast: modelDB.is_last,
            order: modelDB.order,
            team: modelDB.team,
            teamModel: modelDB.team_model && TeamFormatter.fromDB(modelDB.team_model),
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IProcess>): Partial<IProcessDB> {
        return {
            name: model.name,
            number_days_review: model.numberDaysReview,
            is_first: model.isFirst,
            is_last: model.isLast,
            order: model.order,
            team: model.team,
            state: model.state,
        };
    }
}
