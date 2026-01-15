import { message } from "antd";
import { useState } from "react";
import {
    createStandardDocumentUser,
    editStandardDocumentUser,
    filterStandardDocumentUsers,
    updateStandardDocumentUserStatus,
} from "../../services/standard";
import { StandardDocumentUserFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";
import { IStandardUser, IStandardUserDB } from "@/interfaces/standard";

export const useAxiosStandardUsers = () => {
    const [loading, setLoading] = useState(false);
    const [standardUsers, setStandardUsers] = useState<IStandardUser[]>([]);
    const [count, setCount] = useState(0);

    const create = async (
        body:
            | Partial<IStandardUserDB>
            | FormData
            | FormData[]
            | Partial<IStandardUserDB>[]
    ) => {
        try {
            const data = await createStandardDocumentUser(body);
            const status: number = data.status;
            const newStandardDocumentUser: IStandardUser =
                StandardDocumentUserFormatter.fromDB(data.data.data);
            return { status, newStandardDocumentUser };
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
            const data = await filterStandardDocumentUsers(filters, page);
            if (data.standardUsers) {
                setStandardUsers(data.standardUsers);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los standard users");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (
        id: number,
        body: Partial<IStandardUserDB> | FormData
    ) => {
        try {
            const data = await editStandardDocumentUser(id, body);
            const status: number = data.status;
            const editedStandardDocumentUser: IStandardUser =
                StandardDocumentUserFormatter.fromDB(data.data.data);
            return { status, editedStandardDocumentUser };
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

    const updateDocumentUserStatus = async (
        documentUserId: number,
        status: string
    ) => {
        try {
            const data = await updateStandardDocumentUserStatus(
                documentUserId,
                { status }
            );
            const updatedStandardDocumentUser: IStandardUser =
                StandardDocumentUserFormatter.fromDB(data.data.data);
            // Actualizar el estado local
            setStandardUsers((prevDocs) =>
                prevDocs.map((doc) =>
                    doc.id === documentUserId
                        ? updatedStandardDocumentUser
                        : doc
                )
            );
            return { status: data.status, updatedStandardDocumentUser };
        } catch (error: any) {
            console.log(error);
            let errorMessage = "Error al actualizar el estado del documento";
            if (error?.response?.data?.detail) {
                errorMessage = error.response.data.detail;
            } else if (error?.message) {
                errorMessage = error.message;
            }
            message.error(errorMessage);
            return { status: error?.response?.status || 400 };
        }
    };

    return {
        standardUsers,
        loading,
        count,
        create,
        getFiltered,
        edit,
        updateDocumentUserStatus,
    };
};
