import { IUser, IUserDB } from "@/interfaces/users";
import { UserFormatter } from "@/utils/formatters/users";
import axios from "axios";

const path = "/users/user/";

export const createUser = async (
    data: Partial<IUserDB> | FormData | Partial<IUserDB>[]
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

export const filterUsers = async (body = {}, page?: number) => {
    try {
        const response = await axios.post(
            `${path}filters/${page ? `?page=${page}` : ``}`,
            body
        );
        const { data } = response.data;
        const count: number = response.data.count;
        const users: IUser[] = data.map((u: IUserDB, index: number) =>
            UserFormatter.fromDB(u, index)
        );
        const { status } = response;
        return { users, count, status };
    } catch (error) {
        return Promise.reject(error);
    }
};

export const editUser = async (
    id: number,
    data: Partial<IUserDB> | FormData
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

export const editDessasignUserTeam = async (
    id: number,
    data: Partial<IUserDB> | FormData
) => {
    try {
        const response = await axios.put(`${path}dessasign/${id}/`, data, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const getUser = async (id: number) => {
    try {
        const response = await axios.get(`${path}${id}/`);
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};

export const bulkDrivers = async (
    data: Partial<IUserDB> | FormData | Partial<IUserDB>[]
) => {
    try {
        const response = await axios.post(`${path}driver-bulk-upload/`, data, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response;
    } catch (error) {
        return Promise.reject(error);
    }
};
