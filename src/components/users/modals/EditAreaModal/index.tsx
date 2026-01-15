import { Button, Form, Modal, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import { AreaFormFields } from '../../forms/AreaFormFields';
import { useAxiosAreas } from '@/hooks/users/useAxiosAreas';
import { AreaFormatter } from '@/utils/formatters/users';
import { IArea } from '@/interfaces/users';

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IArea;
}

export const EditAreaModal = ({ setChanges, record }: Props) => {

    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { edit } = useAxiosAreas();

    const onFinish = async( values: any) => {
        if ( !record.id ) return
        setLoading( true );
        const data = AreaFormatter.toDB( values );
        const { status, fieldsErrors } = await edit( record.id, data );
        if ( status ) setLoading( false );
        if ( fieldsErrors ) form.setFields( fieldsErrors );
        if ( status === 200 ) {
            setChanges( prev => !prev );
            message.success("Área actualizada");
            setOpen(false);
        };
    };
    
    return (
        <div>
            <Modal
                title = {`Editar área`}
                open={open}
                onCancel={()=> setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading = {loading}
                width={"64rem"}
            >
                <Form
                    name = {`editArea${record.id}`}
                    layout='vertical'
                    form = {form}
                    onFinish={onFinish}
                    initialValues={{...record, avatar: undefined}}
                >
                    <AreaFormFields record={record}/>
                </Form>
            </Modal>
            <div>
                <Button
                    icon = {<EditOutlined/>}
                    type='primary'
                    onClick={()=> setOpen(true)}
                >
                    
                </Button>
            </div>
        </div>
    )
};
