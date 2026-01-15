import React, { useState } from "react";
import { Button, Form, Input, Modal, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useAxiosStandardDocuments } from "@/hooks/standard/useAxiosStandardDocuments";
import { IStandardDocument } from "@/interfaces/standard";
import { DocumentCompletedFormFields } from "@/components/documents/forms/DocumentCompletedFormFields";
import { useAxiosStandards } from "@/hooks/standard";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IStandardDocument;
}

export const EditDocumentCompletedModal = ({ setChanges, record }: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const { edit } = useAxiosStandardDocuments();
    const { edit: editStandard } = useAxiosStandards();

    const onFinish = async (values: any) => {
        if (!record.id) return;
        setLoading(true);
        try {
            const formData = new FormData();
            // formData.append("status_by_reviewer", "PENDIENTE");
            formData.append("status_by_approver", "PENDIENTE");
            if (values?.attachmentCompleted?.length > 0) {
                console.log(values.attachmentCompleted);
                formData.append(
                    "attachment_completed",
                    values.attachmentCompleted[0].originFileObj
                );
            }

            const { status, fieldsErrors } = await edit(record.id, formData);

            if (status === 200) {
                message.success("Archivo actualizado correctamente");
                // const { status: statusStandard, fieldsErrors: feStandard } =
                //     await editStandard(record.standard, { process: 2 });
                // if (statusStandard === 200) {
                //     message.success("Se retornó al proceso de Revisión");
                // }
                form.resetFields();
                setOpen(false);
                setChanges((prev) => !prev);
            } else if (fieldsErrors) {
                form.setFields(fieldsErrors);
            }
        } catch (error) {
            message.error("Error al actualizar el archivo");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Modal
                title={`CARGA DEL DOCUMENTO`}
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"32rem"}
            >
                <Form
                    name={`editDocument${record.id}`}
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{ ...record, avatar: undefined }}
                >
                    <DocumentCompletedFormFields record={record} />
                </Form>
            </Modal>
            <div>
                <Button
                    icon={<UploadOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                ></Button>
            </div>
        </div>
    );
};
