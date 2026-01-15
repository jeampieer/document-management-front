import { PlusOutlined } from '@ant-design/icons';
import { Button, Form, Modal, message } from 'antd';
import React, { useState } from 'react';
import { AreaFormatter } from '@/utils/formatters/users';
import { useAxiosAreas } from '@/hooks/users/useAxiosAreas';
import { AreaFormFields } from '../../forms/AreaFormFields';

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AddAreaModal = ({ setChanges }: Props) => {

    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { create, edit } = useAxiosAreas();

    const onFinish = async( values: any) => {
        setLoading(true);
        const data = AreaFormatter.toDB(values);
        const { status, fieldsErrors, newArea } = await create(data);
        if ( status ) setLoading(false);
        if ( fieldsErrors ) form.setFields( fieldsErrors );
        if ( status === 201 ) {
            message.success("Área creada correctamente");
            form.resetFields();
            setOpen(false);
            setChanges(prev => !prev);
        }
    };

    return (
        <div>
            <Modal
                title = "Agregar área"
                open={open}
                onCancel={()=> setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading = {loading}
                width={"64rem"}
            >
                <Form
                    name = "addArea"
                    layout='vertical'
                    form = {form}
                    onFinish={onFinish}
                >
                    <AreaFormFields isCreated={true}/>
                </Form>
            </Modal>
            <div>
                <Button
                    icon = {<PlusOutlined/>}
                    type='primary'
                    onClick={()=> setOpen(true)}
                >
                    Agregar
                </Button>
            </div>
        </div>
    )
};
