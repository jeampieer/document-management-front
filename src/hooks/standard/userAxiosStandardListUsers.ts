import { message } from "antd";
import { useState } from "react";
import { IStandardListUser, IStandardListUserDB } from "../../interfaces/standard";
import { createStandardListUser, editStandardListUser, filterStandardListUsers } from "../../services/standard";
import { StandardListUserFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosStandardListUsers = () => {
    const [loading, setLoading] = useState(false);
    const [standardListUsers, setStandardListUsers] = useState<IStandardListUser[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body: Partial<IStandardListUserDB> | FormData | Partial<IStandardListUserDB>[]
    ) => {
        try {
            const data = await createStandardListUser(body);
            const status: number = data.status;
            const newStandardListUser: IStandardListUser = StandardListUserFormatter.fromDB(data.data.data);
            return { status, newStandardListUser };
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
            const data = await filterStandardListUsers(filters, page);
            if (data.standardListUsers) {
                setStandardListUsers(data.standardListUsers);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener la lista de estandares");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (id: number, body: Partial<IStandardListUserDB> | FormData) => {
        try {
            const data = await editStandardListUser(id, body);
            const status: number = data.status;
            const editedStandardListUser: IStandardListUser = StandardListUserFormatter.fromDB(
                data.data.data
            );
            return { status, editedStandardListUser };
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

    return {
        standardListUsers,
        loading,
        count,
        create,
        getFiltered,
        edit,
    };
};
