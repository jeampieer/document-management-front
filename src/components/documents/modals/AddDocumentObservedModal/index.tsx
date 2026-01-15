import React, { useState } from "react";
import { Button, Form, Input, Modal, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useAxiosStandardDocuments } from "@/hooks/standard/useAxiosStandardDocuments";
import { IStandardDocument } from "@/interfaces/standard";
import { DocumentObservedFormFields } from "../../forms/DocumentObservedFormFields";

interface Props {
  setChanges: React.Dispatch<React.SetStateAction<boolean>>;
  record: IStandardDocument;
}



export const AddDocumentObservedModal = ({ setChanges, record }: Props) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { edit } = useAxiosStandardDocuments();

  const onFinish = async (values: any) => {
    if (!record.id) return;
    setLoading(true);
    try {
      const formData = new FormData();
      if (values?.attachmentObserved?.length > 0) {
        console.log(values.attachmentObserved)
        formData.append('attachment_observed', values.attachmentObserved[0].originFileObj);
      }

      const { status, fieldsErrors } = await edit(record.id, formData);

      if (status === 200) {
        message.success("Archivo observador actualizado correctamente");
        form.resetFields();
        setOpen(false);
        setChanges((prev) => !prev);
      } else if (fieldsErrors) {
        form.setFields(fieldsErrors);
      }
    } catch (error) {
      message.error("Error al actualizar el archivo observador");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
        <Modal
            title={`Editar documento`}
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
                <DocumentObservedFormFields record={record} />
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