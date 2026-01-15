import { Button, Form, Modal, Tooltip, message } from "antd";
import React, { useEffect, useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { StandardFormFields } from "../../forms/StandardFormFields";
import dayjs from "dayjs";
import { IStandard } from "@/interfaces/standard";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IStandard;
}

export const EditStandardModal = ({ setChanges, record }: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const { edit } = useAxiosStandards();

    const onFinish = async (values: any) => {
        if (!record.id) return;
        setLoading(true);
        const formData = new FormData();
        //formData.append('version', `${values.version}`);

        formData.append(
            "start_elaboration",
            values.start_elaboration?.format("YYYY-MM-DDTHH:mm:ss") || ""
        );
        formData.append(
            "end_elaboration",
            values.end_elaboration?.format("YYYY-MM-DDTHH:mm:ss") || ""
        );
        formData.append(
            "start_revision",
            values.start_revision?.format("YYYY-MM-DDTHH:mm:ss") || ""
        );
        formData.append(
            "end_revision",
            values.end_revision?.format("YYYY-MM-DDTHH:mm:ss") || ""
        );
        formData.append(
            "start_approval",
            values.start_approval?.format("YYYY-MM-DDTHH:mm:ss") || ""
        );
        formData.append(
            "end_approval",
            values.end_approval?.format("YYYY-MM-DDTHH:mm:ss") || ""
        );

        const { status, fieldsErrors } = await edit(record.id, formData);
        if (status) setLoading(false);
        if (fieldsErrors) form.setFields(fieldsErrors);
        if (status === 200) {
            setChanges((prev) => !prev);
            message.success("Protocolo actualizado");
            setOpen(false);
        }
    };

    return (
        <div>
            <Modal
                title={`EDITAR PROTOCOLO`}
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name={`editStandard${record.id}`}
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{
                        ...record,
                        start_elaboration:
                            record.startElaboration &&
                            dayjs(record.startElaboration),
                        end_elaboration:
                            record.endElaboration &&
                            dayjs(record.endElaboration),
                        start_revision:
                            record.startRevision && dayjs(record.startRevision),
                        end_revision:
                            record.endRevision && dayjs(record.endRevision),
                        start_approval:
                            record.startApproval && dayjs(record.startApproval),
                        end_approval:
                            record.endApproval && dayjs(record.endApproval),
                    }}
                >
                    <StandardFormFields record={record} />
                </Form>
            </Modal>
            <div>
                <Tooltip title="Editar">
                    <Button
                        icon={<EditOutlined />}
                        type="primary"
                        onClick={() => setOpen(true)}
                    ></Button>
                </Tooltip>
            </div>
        </div>
    );
};
