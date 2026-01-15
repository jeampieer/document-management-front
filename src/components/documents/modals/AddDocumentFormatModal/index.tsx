import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Modal, message } from "antd";
import React, { useEffect, useState } from "react";
import { DocumentFormFields } from "../../forms/DocumentFormFields";
import { useAxiosStandardDocuments, useAxiosStandards } from "@/hooks/standard";
import { IStandard } from "@/interfaces/standard";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    standard: IStandard;
}

export const AddDocumentFormatModal = ({ setChanges, standard }: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { create, edit } = useAxiosStandardDocuments();

    const onFinish = async (values: any) => {
        setLoading(true);
        const formData = new FormData();
        formData.append("name", `${values.name}`);
        formData.append("standard", `${standard?.id}`);
        // Maneja el valor de "type" según sea el Switch o los Radio buttons
        if (typeof values.type === "boolean") {
            formData.append("type", values.type ? "true" : "false");
        } else {
            formData.append(
                "type",
                values.type === "principal" ? "true" : "false"
            );
        }
        formData.append("state", "true"); // Forzar el valor "true"

        if (values?.attachmentCompleted?.length > 0)
            formData.append(
                "attachment_completed",
                values?.attachmentCompleted[0].originFileObj
            );

        const { status, fieldsErrors, newStandardDocument } = await create(
            formData
        );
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
                title="AGREGAR DOCUMENTO"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name="addDocumentFormat"
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                >
                    <DocumentFormFields isCreated={true} standard={standard} />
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
