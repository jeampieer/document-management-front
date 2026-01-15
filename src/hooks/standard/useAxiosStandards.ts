import { message } from "antd";
import { useState } from "react";
import { IStandard, IStandardDB } from "../../interfaces/standard";
import { createStandard, editStandard, filterStandards } from "../../services/standard";
import { StandardFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosStandards = () => {
    const [loading, setLoading] = useState(false);
    const [standards, setStandards] = useState<IStandard[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body: Partial<IStandardDB> | FormData | Partial<IStandardDB>[]
    ) => {
        try {
            const data = await createStandard(body);
            const status: number = data.status;
            const newStandard: IStandard = StandardFormatter.fromDB(data.data.data);
            return { status, newStandard };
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
            const data = await filterStandards(filters, page);
            if (data.standards) {
                setStandards(data.standards);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los standards");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (id: number, body: Partial<IStandardDB> | FormData) => {
        try {
            const data = await editStandard(id, body);
            const status: number = data.status;
            const editedStandard: IStandard = StandardFormatter.fromDB(data.data.data);
            return { status, editedStandard };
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
        standards,
        loading,
        count,
        create,
        getFiltered,
        edit,
    };
};
