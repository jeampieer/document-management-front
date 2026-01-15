import {
    IStandardProcess,
    IStandardProcessDB,
} from "@/interfaces/standard/standardProcess";
import { StandardProcessFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/standard-process/";

export const createStandardProcess = async (
    data: Partial<IStandardProcessDB> | FormData | Partial<IStandardProcessDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterStandardProcesses = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const standardProcesses: IStandardProcess[] = data.map(
            (u: IStandardProcessDB, index: number) =>
                StandardProcessFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { standardProcesses, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editStandardProcess = async (
    id: number,
    data: Partial<IStandardProcessDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const enviarCorreo = async (
    user_id: number | undefined,
    sp_id: number | undefined,
    notification: string
) => {
    try {
        const response = await axios.post(`${path}send-email-status/`, {
            user_id,
            sp_id,
            notification,
        });
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
