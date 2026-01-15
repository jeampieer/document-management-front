import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Modal, message } from "antd";
import React, { useState } from "react";
import { UserFormatter } from "@/utils/formatters/users";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { UserFormFields } from "../../forms/UserFormFields";
import { SizeType } from "antd/es/config-provider/SizeContext";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    size?: SizeType;
    name?: string;
}

export const AddUserModal = ({
    setChanges,
    size = "middle",
    name = "Agregar",
}: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { create, getFiltered: getUsers } = useAxiosUsers();

    const onFinish = async (values: any) => {
        setLoading(true);
        if (values.role === "CONTRACTOR") {
            const { users } = await getUsers({
                filter: { role: "CONTRACTOR", company: values.company },
            });
            if (users?.length && users?.length >= 2) {
                message.error(
                    "Ya existen 2 usuarios con rol contratista en esta empresa "
                );
                setLoading(false);
                return;
            } else {
                const data = UserFormatter.toDB(values);
                data.password = values.dni;
                data.username = values.dni;
                data.state = true;
                data.is_active = true;
                data.born_date =
                    values.bornDate && values.bornDate.format("YYYY-MM-DD");
                const { status, fieldsErrors, newUser } = await create(data);
                if (status) setLoading(false);
                if (fieldsErrors) form.setFields(fieldsErrors);
                if (status === 201) {
                    message.success("Usuario creado correctamente");
                    form.resetFields();
                    setOpen(false);
                    setChanges((prev) => !prev);
                }
                return;
            }
        }
        const data = UserFormatter.toDB(values);
        data.password = values.dni;
        data.username = values.dni;
        data.state = true;
        data.is_active = true;
        data.born_date =
            values.bornDate && values.bornDate.format("YYYY-MM-DD");
        const { status, fieldsErrors, newUser } = await create(data);
        if (status) setLoading(false);
        if (fieldsErrors) form.setFields(fieldsErrors);
        if (status === 201) {
            message.success("Usuario creado correctamente");
            form.resetFields();
            setOpen(false);
            setChanges((prev) => !prev);
        }
    };

    return (
        <div>
            <Modal
                title="Agregar usuario"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name="addUser"
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                >
                    <UserFormFields isCreated={true} />
                </Form>
            </Modal>
            <div>
                <Button
                    icon={<PlusOutlined />}
                    type="primary"
                    size={size}
                    onClick={() => setOpen(true)}
                >
                    {name}
                </Button>
            </div>
        </div>
    );
};
