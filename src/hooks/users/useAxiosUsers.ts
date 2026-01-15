import { message } from "antd";
import { useState } from "react";
import { IUser, IUserDB } from "../../interfaces/users";
import {
    bulkDrivers,
    createUser,
    editDessasignUserTeam,
    editUser,
    filterUsers,
    getUser,
} from "../../services/users";
import { UserFormatter } from "../../utils/formatters/users";
import { transformKeys } from "@/utils/objects";

export const useAxiosUsers = () => {
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState<IUser[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body: Partial<IUserDB> | FormData | Partial<IUserDB>[]
    ) => {
        try {
            const data = await createUser(body);
            const status: number = data.status;
            const newUser: IUser = UserFormatter.fromDB(data.data.data);
            return { status, newUser };
        } catch (error: any) {
            console.log(error);
            let fieldsErrors = [];
            const errors = transformKeys(error?.response?.data?.data);
            for (const key in errors) {
                if (Object.prototype.hasOwnProperty.call(errors, key)) {
                    fieldsErrors.push({ name: key, errors: [errors[key]] });
                }
            }
            message.error("Error al crear, revise los campos");
            return { status: error?.response?.status || 400, fieldsErrors };
        }
    };

    const getFiltered = async (filters = {}, page?: number) => {
        setLoading(true);
        try {
            const data = await filterUsers(filters, page);
            if (data.users) {
                setUsers(data.users);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status, users: data.users || [] };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los usuarios");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (id: number, body: Partial<IUserDB> | FormData) => {
        try {
            const data = await editUser(id, body);
            const status: number = data.status;
            const editedUser: IUser = UserFormatter.fromDB(data.data.data);
            return { status, editedUser };
        } catch (error: any) {
            console.log(error);
            let fieldsErrors = [];
            console.log("errors", error?.response?.data?.data);
            const errors = transformKeys(error?.response?.data?.data);
            for (const key in errors) {
                if (Object.prototype.hasOwnProperty.call(errors, key)) {
                    fieldsErrors.push({ name: key, errors: [errors[key]] });
                }
            }
            message.error("Error al editar, revise los campos");
            return { status: error?.response?.status || 400, fieldsErrors };
        }
    };

    const get = async (id: number) => {
        try {
            const data = await getUser(id);
            const status: number = data.status;
            const user: IUser = UserFormatter.fromDB(data.data.data);
            return { status, user };
        } catch (error: any) {
            console.log(error);
            message.error("Error al editar, revise los campos");
            return { status: error?.response?.status || 400 };
        }
    };

    const dessasignUserTeam = async (
        id: number,
        body: Partial<IUserDB> | FormData
    ) => {
        try {
            const data = await editDessasignUserTeam(id, body);
            const status: number = data.status;
            return { status };
        } catch (error: any) {
            console.log(error);

            message.error("Error al editar, revise los campos");
            return { status: error?.response?.status || 400 };
        }
    };

    // const driverBulkUpload = async (
    //     body: Partial<IUserDB> | FormData | Partial<IUserDB>[]
    // ) => {
    //     try {
    //         const data = await bulkDrivers(body);
    //         const status: number = data.status;
    //         return { status };
    //     } catch (error: any) {
    //         console.log(error);

    //         message.error("Error en la carga de conductores");
    //         return { status: error?.response?.status || 400 };
    //     }
    // };

    return {
        users,
        loading,
        count,
        create,
        getFiltered,
        get,
        edit,
        dessasignUserTeam,
        // driverBulkUpload,
    };
};
