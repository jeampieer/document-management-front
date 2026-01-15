import { message } from "antd";
import { useState } from "react";
import { IReason, IReasonDB } from "../../interfaces/standard";
import { createReason, editReason, filterReasons } from "../../services/standard";
import { ReasonFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosReasons = () => {
    const [loading, setLoading] = useState(false);
    const [reasons, setReasons] = useState<IReason[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body: Partial<IReasonDB> | FormData | Partial<IReasonDB>[]
    ) => {
        try {
            const data = await createReason(body);
            const status: number = data.status;
            const newReason: IReason = ReasonFormatter.fromDB(data.data.data);
            return { status, newReason };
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
            const data = await filterReasons(filters, page);
            if (data.reasons) {
                setReasons(data.reasons);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los motivos");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (id: number, body: Partial<IReasonDB> | FormData) => {
        try {
            const data = await editReason(id, body);
            const status: number = data.status;
            const editedReason: IReason = ReasonFormatter.fromDB(
                data.data.data
            );
            return { status, editedReason };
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
        reasons,
        loading,
        count,
        create,
        getFiltered,
        edit,
    };
};
