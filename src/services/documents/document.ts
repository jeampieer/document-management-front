import { IDocument, IDocumentDB } from "@/interfaces/documents";
import { DocumentFormatter } from "@/utils/formatters/documents";
import axios from "axios";

const path = "/documents/document/";

export const createDocument = async (
    data: Partial<IDocumentDB> | FormData | FormData[] | Partial<IDocumentDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterDocuments = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const documents: IDocument[] = data.map(
            (u: IDocumentDB, index: number) =>
                DocumentFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { documents, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editDocument = async (
    id: number,
    data: Partial<IDocumentDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
