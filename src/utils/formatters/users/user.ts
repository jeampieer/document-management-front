import { IUser, IUserDB } from "@/interfaces/users";
import { AreaFormatter } from "./area";
import { TeamFormatter } from "./team";

export class UserFormatter {
    static fromDB(modelDB: IUserDB, index?: number): IUser {
        return {
            id: modelDB.id,
            key: modelDB.id,
            username: modelDB.username,
            email: modelDB.email,
            dni: modelDB.dni,
            firstName: modelDB.first_name,
            lastName: modelDB.last_name,
            middleName: modelDB.middle_name,
            avatar: modelDB.avatar,
            phone: modelDB.phone,
            address: modelDB.address,
            role: modelDB.role,
            area: modelDB.area,
            areaModel: modelDB.area_model && AreaFormatter.fromDB(modelDB.area_model),
            team: modelDB.team,
            teamModel: modelDB.team_model && TeamFormatter.fromDB(modelDB.team_model),
            position: modelDB.position,
            bornDate: modelDB.born_date,
            isStaff: modelDB.is_staff,
            age: modelDB.age,
            isActive: modelDB.is_active,
            isSuperUser: modelDB.is_superuser,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IUser>): Partial<IUserDB> {
        return {
            username: model.username,
            email: model.email,
            dni: model.dni,
            first_name: model.firstName,
            last_name: model.lastName,
            middle_name: model.middleName,
            avatar: model.avatar,
            phone: model.phone,
            address: model.address,
            role: model.role,
            area: model.area,
            team: model.team,
            position: model.position,
            born_date: model.bornDate,
            is_staff: model.isStaff,
            is_active: model.isActive,
            state: model.state,
        };
    }
}
