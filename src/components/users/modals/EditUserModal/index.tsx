import { Button, Form, Modal, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import { UserFormFields } from '../../forms/UserFormFields';
import { useAxiosUsers } from '@/hooks/users/useAxiosUsers';
import { UserFormatter } from '@/utils/formatters/users';
import { IUser } from '@/interfaces/users';
import dayjs from 'dayjs';

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IUser;
}

export const EditUserModal = ({ setChanges, record }: Props) => {

    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { edit } = useAxiosUsers();

    const onFinish = async( values: any) => {
        if ( !record.id ) return
        setLoading( true );
        const data = UserFormatter.toDB( values );
        data.born_date = values.bornDate && values.bornDate.format("YYYY-MM-DD");
        const { status, fieldsErrors } = await edit( record.id, data );
        if ( status ) setLoading( false );
        if ( fieldsErrors ) form.setFields( fieldsErrors );
        if ( status === 200 ) {
            setChanges( prev => !prev );
            message.success("Usuario actualizado");
            setOpen(false);
        };
    };
    
    return (
        <div>
            <Modal
                title = {`Editar usuario ${record.dni}`}
                open={open}
                onCancel={()=> setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading = {loading}
                width={"64rem"}
            >
                <Form
                    name = {`editUser${record.id}`}
                    layout='vertical'
                    form = {form}
                    onFinish={onFinish}
                    initialValues={{
                        ...record, 
                        avatar: undefined,
                        bornDate: record.bornDate && dayjs(record.bornDate, "YYYY-MM-DD"),
                    }}
                >
                    <UserFormFields record={record}/>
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
