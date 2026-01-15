import { message } from "antd";
import { useState } from "react";
import { IDocument, IDocumentDB } from "../../interfaces/documents";
import { createDocument, editDocument, filterDocuments } from "../../services/documents";
import { DocumentFormatter } from "../../utils/formatters/documents";
import { transformKeys } from "@/utils/objects";

export const useAxiosDocuments = ( ) => {

    const [ loading, setLoading ] = useState( false );
    const [ documents, setDocuments ] = useState<IDocument[]>([]);
    const [ count, setCount ] = useState( 0 );

    const create = async ( body: Partial<IDocumentDB> | FormData |FormData[] | Partial<IDocumentDB>[] ) => {
        try {
            const data = await createDocument( body );
            const status:number = data.status;
            const newDocument:IDocument = DocumentFormatter.fromDB( data.data.data );
            return { status, newDocument }
        } catch ( error: any ) {
            console.log( error );
            let fieldsErrors = [];
            const errors = transformKeys(error?.response?.data?.data)
            for (const key in errors) {
                if (Object.prototype.hasOwnProperty.call(errors, key)) {
                    fieldsErrors.push({ name: key, errors: [errors[key]] });
                }
            }
            message.error('Error al crear, revise los campos');
            return { status: error?.response?.status || 400, fieldsErrors };
        }
    };

    const getFiltered = async ( filters={}, page ?: number ) => {
        setLoading( true );
        try {
            const data = await filterDocuments( filters, page );
            if (data.documents) {
                setDocuments( data.documents );
                setCount( data.count || 0 );
                setLoading( false );
            };
            return { status: data.status };
        } catch ( error:any ) {
            console.log( error );
            setLoading( false );
            message.error( 'No se pudo obtener los documentos' );
            return { status: error?.response?.status || 400 };
        }
    };



    const edit = async (id: number, body: Partial<IDocumentDB> | FormData) => {
        try {
            const data = await editDocument( id, body );
            const status:number = data.status;
            const editedDocument:IDocument = DocumentFormatter.fromDB( data.data.data );
            return { status, editedDocument }
        } catch ( error: any ) {
            console.log( error );
            let fieldsErrors = [];
            console.log("errors", error?.response?.data?.data);
            const errors = transformKeys(error?.response?.data?.data);
            for (const key in errors) {
                if (Object.prototype.hasOwnProperty.call(errors, key)) {
                    fieldsErrors.push({ name: key, errors: [errors[key]] });
                }
            }
            message.error('Error al editar, revise los campos');
            return { status: error?.response?.status || 400, fieldsErrors };
        }
    };

    return {
        documents,
        loading,
        count,
        create,
        getFiltered,
        edit,
    }
};
