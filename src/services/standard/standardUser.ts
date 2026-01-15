import { IStandardUser, IStandardUserDB } from "@/interfaces/standard";
import { StandardDocumentUserFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/standard-user/";

export const createStandardDocumentUser = async (
    data:
        | Partial<IStandardUserDB>
        | FormData
        | FormData[]
        | Partial<IStandardUserDB>[]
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

export const filterStandardDocumentUsers = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const standardUsers: IStandardUser[] = data.map(
            (u: IStandardUserDB, index: number) =>
                StandardDocumentUserFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { standardUsers, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editStandardDocumentUser = async (
    id: number,
    data: Partial<IStandardUserDB> | FormData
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

export const updateStandardDocumentUserStatus = async (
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
