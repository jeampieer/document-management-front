
import { IArea, IAreaDB } from "@/interfaces/users";
import { AreaFormatter } from "@/utils/formatters/users";
import axios from "axios";

const path = "/users/area/";

export const createArea = async (data: Partial<IAreaDB> | FormData | Partial<IAreaDB>[]) => {
    try {
        const response = await axios.post(`${path}`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const filterAreas = async ( body = {}, page ?: number ) => {
    try {
        const response = await axios.post(`${path}filters/${ page ? `?page=${ page }`: `` }`, body );
        const { data } = response.data;
        const count: number = response.data.count;
        const areas: IArea[] = data.map((u: IAreaDB, index: number) => AreaFormatter.fromDB(u, index));
        const { status } = response;
        return { areas, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editArea = async ( id: number, data: Partial<IAreaDB> | FormData ) => {
    try {
        const response = await axios.put(`${path}${id}/`, data);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
