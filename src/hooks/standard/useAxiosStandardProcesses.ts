import { message } from "antd";
import { useState } from "react";
import {
    IStandardProcess,
    IStandardProcessDB,
} from "../../interfaces/standard/standardProcess";
import {
    createStandardProcess,
    editStandardProcess,
    enviarCorreo,
    filterStandardProcesses,
} from "../../services/standard";
import { StandardProcessFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosStandardProcesses = () => {
    const [loading, setLoading] = useState(false);
    const [standardProcesses, setStandardProcesses] = useState<
        IStandardProcess[]
    >([]);
    const [count, setCount] = useState(0);

    const create = async (
        body:
            | Partial<IStandardProcessDB>
            | FormData
            | Partial<IStandardProcessDB>[]
    ) => {
        try {
            const data = await createStandardProcess(body);
            const status: number = data.status;
            const newStandardProcess: IStandardProcess =
                StandardProcessFormatter.fromDB(data.data.data);
            return { status, newStandardProcess };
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
            const data = await filterStandardProcesses(filters, page);
            if (data.standardProcesses) {
                setStandardProcesses(data.standardProcesses);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los procesos del standard");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (
        id: number,
        body: Partial<IStandardProcessDB> | FormData
    ) => {
        try {
            const data = await editStandardProcess(id, body);
            const status: number = data.status;
            const editedStandardProcess: IStandardProcess =
                StandardProcessFormatter.fromDB(data.data.data);
            return { status, editedStandardProcess };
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

    const sendEmail = async (
        userId: number | undefined,
        spId: number | undefined,
        notification: string
    ) => {
        setLoading(true);
        try {
            const response = await enviarCorreo(userId, spId, notification);
            setLoading(false);
            return { status: response.status, data: response.data };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            console.log("errors", error?.response?.data?.data);
            return {
                status: error?.response?.status || 500,
                error: error.message,
            };
        }
    };

    return {
        standardProcesses,
        loading,
        count,
        create,
        getFiltered,
        edit,
        sendEmail,
    };
};
