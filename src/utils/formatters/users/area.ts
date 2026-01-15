import { IArea, IAreaDB } from "@/interfaces/users";

export class AreaFormatter {
    static fromDB(modelDB: IAreaDB, index?: number): IArea {
        return {
            id: modelDB.id,
            key: modelDB.id,
            name: modelDB.name,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IArea>): Partial<IAreaDB> {
        return {
            name: model.name,
            state: model.state,
        };
    }
}
