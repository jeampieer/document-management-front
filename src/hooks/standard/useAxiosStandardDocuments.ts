import { message } from "antd";
import { useState } from "react";
import {
    IStandardDocument,
    IStandardDocumentDB,
} from "../../interfaces/standard/standardDocument";
import {
    createStandardDocument,
    deleteStandardDocument,
    editStandardDocument,
    filterStandardDocuments,
    updateStandardDocumentStatus,
} from "../../services/standard";
import { StandardDocumentFormatter } from "../../utils/formatters/standard";
import { transformKeys } from "@/utils/objects";

export const useAxiosStandardDocuments = () => {
    const [loading, setLoading] = useState(false);
    const [standardDocuments, setStandardDocuments] = useState<
        IStandardDocument[]
    >([]);
    const [count, setCount] = useState(0);

    const create = async (
        body:
            | Partial<IStandardDocumentDB>
            | FormData
            | FormData[]
            | Partial<IStandardDocumentDB>[]
    ) => {
        try {
            const data = await createStandardDocument(body);
            const status: number = data.status;
            const newStandardDocument: IStandardDocument =
                StandardDocumentFormatter.fromDB(data.data.data);
            return { status, newStandardDocument };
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
            const data = await filterStandardDocuments(filters, page);
            if (data.standardDocuments) {
                setStandardDocuments(data.standardDocuments);
                setCount(data.count || 0);
                setLoading(false);
            }
            return { status: data.status };
        } catch (error: any) {
            console.log(error);
            setLoading(false);
            message.error("No se pudo obtener los documentos del standard");
            return { status: error?.response?.status || 400 };
        }
    };

    const edit = async (
        id: number,
        body: Partial<IStandardDocumentDB> | FormData
    ) => {
        try {
            const data = await editStandardDocument(id, body);
            const status: number = data.status;
            const editedStandardDocument: IStandardDocument =
                StandardDocumentFormatter.fromDB(data.data.data);
            return { status, editedStandardDocument };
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

    const updateDocumentStatus = async (documentId: number, status: string) => {
        try {
            const data = await updateStandardDocumentStatus(documentId, {
                status,
            });
            const updatedStandardDocument: IStandardDocument =
                StandardDocumentFormatter.fromDB(data.data.data);
            // Actualizar el estado local
            setStandardDocuments((prevDocs) =>
                prevDocs.map((doc) =>
                    doc.id === documentId ? updatedStandardDocument : doc
                )
            );
            return { status: data.status, updatedStandardDocument };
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

    const remove = async (id: number) => {
        try {
            const data = await deleteStandardDocument(id);
            const status: number = data.status;
            return { status };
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
            message.error("Error al eliminar, revise los campos");
            return { status: error?.response?.status || 400, fieldsErrors };
        }
    };

    return {
        standardDocuments,
        loading,
        count,
        create,
        getFiltered,
        edit,
        updateDocumentStatus,
        remove,
    };
};
