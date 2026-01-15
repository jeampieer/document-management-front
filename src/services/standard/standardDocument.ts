import {
    IStandardDocument,
    IStandardDocumentDB,
} from "@/interfaces/standard/standardDocument";
import { StandardDocumentFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/standard-document/";

export const createStandardDocument = async (
    data:
        | Partial<IStandardDocumentDB>
        | FormData
        | FormData[]
        | Partial<IStandardDocumentDB>[]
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

export const filterStandardDocuments = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const standardDocuments: IStandardDocument[] = data.map(
            (u: IStandardDocumentDB, index: number) =>
                StandardDocumentFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { standardDocuments, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editStandardDocument = async (
    id: number,
    data: Partial<IStandardDocumentDB> | FormData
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

export const updateStandardDocumentStatus = async (
    id: number,
    data: { status: string }
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const deleteStandardDocument = async (id: number) => {
    try {
        const response = await axios.delete(`${path}${id}/`);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
