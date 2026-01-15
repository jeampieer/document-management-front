import { IStandardList, IStandardListDB } from "@/interfaces/standard";
import { StandardListFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/standard-list/";

export const createStandardList = async (
    data: Partial<IStandardListDB> | FormData | Partial<IStandardListDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterStandardLists = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const standardLists: IStandardList[] = data.map((u: IStandardListDB, index: number) =>
            StandardListFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { standardLists, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editStandardList = async (
    id: number,
    data: Partial<IStandardListDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
