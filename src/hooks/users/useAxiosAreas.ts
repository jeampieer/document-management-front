import { message } from "antd";
import { useState } from "react";
import { IArea, IAreaDB } from "../../interfaces/users";
import { createArea, editArea, filterAreas } from "../../services/users";
import { AreaFormatter } from "../../utils/formatters/users";
import { transformKeys } from "@/utils/objects";

export const useAxiosAreas = ( ) => {

    const [ loading, setLoading ] = useState( false );
    const [ areas, setAreas ] = useState<IArea[]>([]);
    const [ count, setCount ] = useState( 0 );

    const create = async ( body: Partial<IAreaDB> | FormData | Partial<IAreaDB>[] ) => {
        try {
            const data = await createArea( body );
            const status:number = data.status;
            const newArea:IArea = AreaFormatter.fromDB( data.data.data );
            return { status, newArea }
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
            const data = await filterAreas( filters, page );
            if (data.areas) {
                setAreas( data.areas );
                setCount( data.count || 0 );
                setLoading( false );
            };
            return { status: data.status };
        } catch ( error:any ) {
            console.log( error );
            setLoading( false );
            message.error( 'No se pudo obtener las áreas' );
            return { status: error?.response?.status || 400 };
        }
    };



    const edit = async (id: number, body: Partial<IAreaDB> | FormData) => {
        try {
            const data = await editArea( id, body );
            const status:number = data.status;
            const editedArea:IArea = AreaFormatter.fromDB( data.data.data );
            return { status, editedArea }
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
        areas,
        loading,
        count,
        create,
        getFiltered,
        edit,
    }
};
