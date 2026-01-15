import { IReason, IReasonDB } from "@/interfaces/standard";
import { ReasonFormatter } from "@/utils/formatters/standard";
import axios from "axios";

const path = "/standard/reason/";

export const createReason = async (
    data: Partial<IReasonDB> | FormData | Partial<IReasonDB>[]
) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterReasons = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const reasons: IReason[] = data.map((u: IReasonDB, index: number) =>
            ReasonFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { reasons, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editReason = async (
    id: number,
    data: Partial<IReasonDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
