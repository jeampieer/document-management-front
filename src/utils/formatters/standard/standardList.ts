import { IStandardList, IStandardListDB } from "@/interfaces/standard";

export class StandardListFormatter {
    static fromDB(modelDB: IStandardListDB, index?: number): IStandardList {
        return {
            id: modelDB.id,
            key: modelDB.id,
            name: modelDB.name,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IStandardList>): Partial<IStandardListDB> {
        return {
            name: model.name,
            state: model.state,
        };
    }
}
