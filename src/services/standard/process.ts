import { IProcess, IProcessDB } from "@/interfaces/standard";
import { ProcessFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/process/";

export const createProcess = async (
    data: Partial<IProcessDB> | FormData | Partial<IProcessDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterProcesses = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const processes: IProcess[] = data.map((u: IProcessDB, index: number) =>
            ProcessFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { processes, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editProcess = async (
    id: number,
    data: Partial<IProcessDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
