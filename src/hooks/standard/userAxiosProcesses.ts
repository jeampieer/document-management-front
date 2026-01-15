import { message } from "antd";
import { useState } from "react";
import { IProcess, IProcessDB } from "../../interfaces/standard";
import {
    createProcess,
    editProcess,
    filterProcesses,
} from "../../services/standard";
import { ProcessFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosProcesses = () => {
    const [loading, setLoading] = useState(false);
    const [processes, setProcesss] = useState<IProcess[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body: Partial<IProcessDB> | FormData | Partial<IProcessDB>[]
    ) => {
        try {
            const data = await createProcess(body);
            const status: number = data.status;
            const newProcess: IProcess = ProcessFormatter.fromDB(
                data.data.data
            );
            return { status, newProcess };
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
            const data = await filterProcesses(filters, page);
            if (data.processes) {
                setProcesss(data.processes);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los procesos");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (id: number, body: Partial<IProcessDB> | FormData) => {
        try {
            const data = await editProcess(id, body);
            const status: number = data.status;
            const editedProcess: IProcess = ProcessFormatter.fromDB(
                data.data.data
            );
            return { status, editedProcess };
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
        processes,
        loading,
        count,
        create,
        getFiltered,
        edit,
    };
};
