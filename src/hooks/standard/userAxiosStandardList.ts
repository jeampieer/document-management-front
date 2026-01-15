import { message } from "antd";
import { useState } from "react";
import { IStandardList, IStandardListDB } from "../../interfaces/standard";
import { createStandardList, editStandardList, filterStandardLists } from "../../services/standard";
import { StandardListFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosStandardLists = () => {
    const [loading, setLoading] = useState(false);
    const [standardLists, setStandardLists] = useState<IStandardList[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body: Partial<IStandardListDB> | FormData | Partial<IStandardListDB>[]
    ) => {
        try {
            const data = await createStandardList(body);
            const status: number = data.status;
            const newStandardList: IStandardList = StandardListFormatter.fromDB(data.data.data);
            return { status, newStandardList };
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
            const data = await filterStandardLists(filters, page);
            if (data.standardLists) {
                setStandardLists(data.standardLists);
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

    const edit = async (id: number, body: Partial<IStandardListDB> | FormData) => {
        try {
            const data = await editStandardList(id, body);
            const status: number = data.status;
            const editedStandardList: IStandardList = StandardListFormatter.fromDB(
                data.data.data
            );
            return { status, editedStandardList };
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
        standardLists,
        loading,
        count,
        create,
        getFiltered,
        edit,
    };
};
