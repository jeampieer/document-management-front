import { IDocument, IDocumentDB } from "@/interfaces/documents";

export class DocumentFormatter {
    static fromDB(modelDB: IDocumentDB, index?: number): IDocument {
        return {
            id: modelDB.id,
            n: (index || 0) + 1,
            key: modelDB.id,
            name: modelDB.name,
            description: modelDB.description,
            formatAttachment: modelDB.format_attachment,
            formatAttachmentName: modelDB.format_attachment_name,
            state: modelDB.state,
            modified: modelDB.modified,
            created: modelDB.created,
        };
    }

    static toDB(model: Partial<IDocument>): Partial<IDocumentDB> {
        return {
            name: model.name,
            description: model.description,
            format_attachment: model.formatAttachment,
            format_attachment_name: model.formatAttachmentName,
            state: model.state,
        };
    }
}
