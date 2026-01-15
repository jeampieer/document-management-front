import { IReason, IReasonDB } from "@/interfaces/standard";

export class ReasonFormatter {
    static fromDB(modelDB: IReasonDB, index?: number): IReason {
        return {
            id: modelDB.id,
            key: modelDB.id,
            name: modelDB.name,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IReason>): Partial<IReasonDB> {
        return {
            name: model.name,
            state: model.state,
        };
    }
}
