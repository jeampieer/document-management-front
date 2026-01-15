import { ITeam, ITeamDB } from "@/interfaces/users";

export class TeamFormatter {
    static fromDB(modelDB: ITeamDB, index?: number): ITeam {
        return {
            id: modelDB.id,
            key: modelDB.id,
            name: modelDB.name,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<ITeam>): Partial<ITeamDB> {
        return {
            name: model.name,
            state: model.state,
        };
    }
}
