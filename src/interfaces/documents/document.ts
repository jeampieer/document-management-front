import { IBase } from "../general";

export interface IDocument extends IBase {
    name: string;
    description?: string;
    formatAttachment?: string; // Path to the file
    formatAttachmentName?: string;
    state: boolean;
}

export interface IDocumentDB extends IBase {
    name: string;
    description?: string;
    format_attachment?: string; // Path to the file
    format_attachment_name?: string;
    state: boolean;
}
