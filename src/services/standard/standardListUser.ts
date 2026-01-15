import { IStandardListUser, IStandardListUserDB } from "@/interfaces/standard";
import { StandardListUserFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/standard-list-user/";

export const createStandardListUser = async (
    data: Partial<IStandardListUserDB> | FormData | Partial<IStandardListUserDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterStandardListUsers = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const standardListUsers: IStandardListUser[] = data.map((u: IStandardListUserDB, index: number) =>
            StandardListUserFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { standardListUsers, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editStandardListUser = async (
    id: number,
    data: Partial<IStandardListUserDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
