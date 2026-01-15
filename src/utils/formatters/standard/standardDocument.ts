import {
    IStandardDocument,
    IStandardDocumentDB,
} from "@/interfaces/standard/standardDocument";
import { StandardFormatter } from "./standard";
import { DocumentFormatter } from "../documents";
import { UserFormatter } from "../users";

export class StandardDocumentFormatter {
    static fromDB(
        modelDB: IStandardDocumentDB,
        index?: number
    ): IStandardDocument {
        return {
            id: modelDB.id,
            key: modelDB.id,
            name: modelDB.name,
            standard: modelDB.standard,
            standardModel:
                modelDB.standard_model &&
                StandardFormatter.fromDB(modelDB.standard_model),
            formatAttachment: modelDB.format_attachment,
            attachmentObservedReviewer: modelDB.attachment_observed_reviewer,
            attachmentObservedApprover: modelDB.attachment_observed_approver,
            attachmentCompleted: modelDB.attachment_completed,
            formatAttachmentName: modelDB.format_attachment_name,
            statusByElaborator: modelDB.status_by_elaborator,
            statusByReviewer: modelDB.status_by_reviewer,
            statusByApprover: modelDB.status_by_approver,

            elaboratorBy: modelDB.elaborator_by,
            elaboratorByModel:
                modelDB.elaborator_by_model &&
                UserFormatter.fromDB(modelDB.elaborator_by_model),

            reviewBy: modelDB.review_by,
            reviewByModel:
                modelDB.review_by_model &&
                UserFormatter.fromDB(modelDB.review_by_model),
            approverBy: modelDB.approver_by,
            approverByModel:
                modelDB.approver_by_model &&
                UserFormatter.fromDB(modelDB.approver_by_model),

            observationByElaborator: modelDB.observation_by_elaborator,
            observationByReviewer: modelDB.observation_by_reviewer,
            observationByApprover: modelDB.observation_by_approver,
            type: modelDB.type,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(
        model: Partial<IStandardDocument>
    ): Partial<IStandardDocumentDB> {
        return {
            name: model.name,
            standard: model.standard,
            format_attachment: model.formatAttachment,
            attachment_observed_reviewer: model.attachmentObservedReviewer,
            attachment_observed_approver: model.attachmentObservedApprover,
            attachment_completed: model.attachmentCompleted,
            format_attachment_name: model.formatAttachmentName,
            status_by_elaborator: model.statusByElaborator,
            status_by_reviewer: model.statusByReviewer,
            status_by_approver: model.statusByApprover,
            elaborator_by: model.elaboratorBy,
            review_by: model.reviewBy,
            approver_by: model.approverBy,
            observation_by_elaborator: model.observationByElaborator,
            observation_by_reviewer: model.observationByReviewer,
            observation_by_approver: model.observationByApprover,
            type: model.type,
            state: model.state,
        };
    }
}
