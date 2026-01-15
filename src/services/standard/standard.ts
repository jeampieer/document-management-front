import { IStandard, IStandardDB } from "@/interfaces/standard";
import { StandardFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/standard/";

export const createStandard = async (
    data: Partial<IStandardDB> | FormData | Partial<IStandardDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterStandards = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const standards: IStandard[] = data.map((u: IStandardDB, index: number) =>
            StandardFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { standards, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editStandard = async (
    id: number,
    data: Partial<IStandardDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

