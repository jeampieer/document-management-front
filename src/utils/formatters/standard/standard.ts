import { IStandard, IStandardDB } from "@/interfaces/standard";
import { UserFormatter } from "../users/user";
import { ProcessFormatter } from "./process";
import { AreaFormatter } from "../users/area";
import { StandardListFormatter } from "./standardList";
import { StandardListUserFormatter } from "./standardListUser";

export class StandardFormatter {
    static fromDB(modelDB: IStandardDB, index?: number): IStandard {
        return {
            id: modelDB.id,
            key: modelDB.id,
            user: modelDB.user,
            standard: modelDB.standard,
            standardListName: modelDB.standard_list_name,
            protocolStandardListName: modelDB.protocol_standard_list_name,
            isProtocol: modelDB.is_protocol,
            standardList: modelDB.standard_list,
            createdBy: modelDB.created_by,
            reviewBy: modelDB.review_by,
            area: modelDB.area,
            process: modelDB.process,
            status: modelDB.status,
            observations: modelDB.observations,
            startDatetime: modelDB.start_datetime,
            datetimeProcess: modelDB.datetime_process,
            endDatetime: modelDB.end_datetime,
            state: modelDB.state,

            startElaboration: modelDB.start_elaboration,
            endElaboration: modelDB.end_elaboration,
            startRevision: modelDB.start_revision,
            endRevision: modelDB.end_revision,
            startApproval: modelDB.start_approval,
            endApproval: modelDB.end_approval,

            userModel:
                modelDB.user_model && UserFormatter.fromDB(modelDB.user_model),
            standardModel:
                modelDB.standard_model &&
                StandardFormatter.fromDB(modelDB.standard_model),
            standardListModel:
                modelDB.standard_list_model &&
                StandardListFormatter.fromDB(modelDB.standard_list_model),
            createdByModel:
                modelDB.created_by_model &&
                UserFormatter.fromDB(modelDB.created_by_model),
            reviewByModel:
                modelDB.review_by_model &&
                UserFormatter.fromDB(modelDB.review_by_model),
            areaModel:
                modelDB.area_model && AreaFormatter.fromDB(modelDB.area_model),
            processModel:
                modelDB.process_model &&
                ProcessFormatter.fromDB(modelDB.process_model),
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IStandard>): Partial<IStandardDB> {
        return {
            user: model.user,
            standard: model.standard,
            standard_list_name: model.standardListName,
            protocol_standard_list_name: model.protocolStandardListName,
            is_protocol: model.isProtocol,
            standard_list: model.standardList,
            created_by: model.createdBy,
            review_by: model.reviewBy,
            area: model.area,
            process: model.process,
            status: model.status,
            observations: model.observations,
            start_datetime: model.startDatetime,
            datetime_process: model.datetimeProcess,
            end_datetime: model.endDatetime,
            state: model.state,
            start_elaboration: model.startElaboration,
            end_elaboration: model.endElaboration,
            start_revision: model.startRevision,
            end_revision: model.endRevision,
            start_approval: model.startApproval,
            end_approval: model.endApproval,
        };
    }
}
