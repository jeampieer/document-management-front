import { useAxiosDocuments } from "@/hooks/documents/useAxiosDocuments";
import { DocumentFormatter } from "@/utils/formatters/documents";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Modal, message } from "antd";
import React, { useState } from "react";
import { DocumentFormFields } from "../../forms/DocumentFormFields";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AddDocumentModal = ({ setChanges }: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { create, edit } = useAxiosDocuments();

    const onFinish = async (values: any) => {
        setLoading(true);
        const data = DocumentFormatter.toDB(values);
        if (values?.formatAttachment?.length > 0)
            data.format_attachment = values.formatAttachment[0].originFileObj;
        data.state = true;
        const { status, fieldsErrors, newDocument } = await create(data);
        if (status) setLoading(false);
        if (fieldsErrors) form.setFields(fieldsErrors);
        if (status === 201) {
            message.success("Documento creado correctamente");
            form.resetFields();
            setOpen(false);
            setChanges((prev) => !prev);
        }
    };

    return (
        <div>
            <Modal
                title="Agregar documento"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name="addDocument"
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                >
                    <DocumentFormFields isCreated={true} />
                </Form>
            </Modal>
            <div>
                <Button
                    icon={<PlusOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                >
                    Agregar
                </Button>
            </div>
        </div>
    );
};
