import { Button, Form, Modal, message } from "antd";
import React, { useEffect, useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { IStandard, IStandardDocument } from "@/interfaces/standard";
import { useAxiosStandardDocuments } from "@/hooks/standard";
import { EditDocumentFormFields } from "../../forms/EditDocumentFormFields";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IStandardDocument;
    standard?: IStandard;
}

export const EditDocumentModal = ({ setChanges, record, standard }: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { edit } = useAxiosStandardDocuments();

    const onFinish = async (values: any) => {
        if (!record.id) return;
        setLoading(true);
        const formData = new FormData();
        formData.append("name", `${values.name}`);
        formData.append("optional", `${values.optional}`);
        if (typeof values.type === "boolean") {
            formData.append("type", values.type ? "true" : "false");
        } else {
            formData.append(
                "type",
                values.type === "principal" ? "true" : "false"
            );
        }
        formData.append("state", "true"); // Forzar el valor "true"

        // formData.append("type", `${values.type}`);
        if (values?.formatAttachment?.length > 0)
            formData.append(
                "format_attachment",
                values?.formatAttachment[0]?.originFileObj || null
            );
        const { status, fieldsErrors } = await edit(record.id, formData);
        if (status) setLoading(false);
        if (fieldsErrors) form.setFields(fieldsErrors);
        if (status === 200) {
            setChanges((prev) => !prev);
            message.success("Documento actualizado");
            setOpen(false);
        }
    };

    return (
        <div>
            <Modal
                title={`EDITAR DOCUMENTO`}
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name={`editDocument${record.id}`}
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{ ...record, avatar: undefined }}
                >
                    <EditDocumentFormFields
                        record={record}
                        standard={standard}
                    />
                </Form>
            </Modal>
            <div>
                <Button
                    icon={<EditOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                ></Button>
            </div>
        </div>
    );
};
