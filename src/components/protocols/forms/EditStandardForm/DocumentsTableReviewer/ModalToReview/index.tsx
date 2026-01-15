import {
    listStandardDocumentStatus,
    listStandardStatus,
} from "@/helpers/variables/standard";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";
import { useAxiosStandardDocuments } from "@/hooks/standard/useAxiosStandardDocuments";
import {
    IStandardDocument,
    IStandardDocumentDB,
} from "@/interfaces/standard/standardDocument";
import { StandardDocumentFormatter } from "@/utils/formatters/standard";
import { EditOutlined, UploadOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Select, Upload, message } from "antd";
import React, { useEffect, useState } from "react";

interface Props {
    record: IStandardDocument;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    disabled?: boolean;
}

export const ModalToReview = ({ record, setChanges, disabled }: Props) => {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const [form] = Form.useForm();

    const { create, edit } = useAxiosStandardDocuments();

    const { sendEmail, getFiltered, standardProcesses } =
        useAxiosStandardProcesses();

    const { edit: editStandard } = useAxiosStandards();

    const onFinish = async (values: any) => {
        console.log(values);
        if (!record.id) return;
        setLoading(true);
        const data = StandardDocumentFormatter.toDB(values);
        if (values?.attachmentObservedReviewer?.length > 0)
            data.attachment_observed_reviewer =
                values.attachmentObservedReviewer[0].originFileObj;
        const { status, fieldsErrors } = await edit(record.id, data);
        if (fieldsErrors) {
            form.setFields(fieldsErrors);
            setLoading(false);
            return;
        }
        if (status === 200) {
            // if (
            //     values.statusByReviewer === "OBSERVADO" &&
            //     standardProcesses[0].reviewBy
            // ) {
            //     await editStandard(record?.standard, { status: "OBSERVADO" });
            //     const { status: statusSendEmail } = await sendEmail(
            //         standardProcesses[0]?.reviewBy,
            //         standardProcesses[0]?.id,
            //         "REVIEW_OBSERVED"
            //     );
            //     if (statusSendEmail === 200) {
            //         message.success("Correo enviado a elaborador");
            //     }
            // }
            setChanges((prev) => !prev);
            message.success("Documento del Protocolo actualizado");
            setLoading(false);
            setOpen(false);
        }
    };

    const props = {
        accept: ".docx,.pdf,.xlsx",
        action: (file: File) => {
            return new Promise<string>((resolve, reject) => {
                if (file.size > 10 * 1024 * 1024) {
                    // Si el tamaño del archivo supera los 3MB, muestra un mensaje de error
                    message.error("El archivo debe ser menor a 10MB");
                    reject("");
                } else {
                    resolve("");
                }
            });
        },
        maxCount: 1,
        onRemove: () => {},
    };
    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    };

    useEffect(() => {
        getFiltered({
            filter: { standard: record.standard, process__order: 1 },
        });
    }, [record]);

    return (
        <div>
            <Modal
                title="REVISIÓN DEL DOCUMENTO"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name={`ModalToReview`}
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{ ...record }}
                >
                    <div className="autoGrid">
                        <Form.Item
                            name={`statusByReviewer`}
                            label="Estado"
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <Select placeholder="Selecciona un estado">
                                {listStandardDocumentStatus.map((i) => (
                                    <Select.Option values={i.id} key={i.id}>
                                        {i.name}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                        <Form.Item
                            noStyle
                            shouldUpdate={(prevValues, currentValues) =>
                                prevValues.statusByReviewer !==
                                currentValues.statusByReviewer
                            }
                        >
                            {({ getFieldValue }) => {
                                return getFieldValue("statusByReviewer") ===
                                    "OBSERVADO" ? (
                                    <Form.Item
                                        name="attachmentObservedReviewer"
                                        label="Documento Observado"
                                        valuePropName="attachmentObserved"
                                        getValueFromEvent={normFile}
                                        dependencies={["statusByReviewer"]}
                                        rules={[
                                            ({ getFieldValue }) => ({
                                                validator(_, value) {
                                                    if (
                                                        getFieldValue(
                                                            "statusByReviewer"
                                                        ) === "OBSERVADO" &&
                                                        (!value ||
                                                            value.length === 0)
                                                    ) {
                                                        return Promise.reject(
                                                            new Error(
                                                                'Debes subir un archivo si el estado es "Observado"'
                                                            )
                                                        );
                                                    }
                                                    return Promise.resolve();
                                                },
                                            }),
                                        ]}
                                    >
                                        <Upload {...props}>
                                            <Button icon={<UploadOutlined />}>
                                                Subir archivo
                                            </Button>
                                        </Upload>
                                    </Form.Item>
                                ) : null;
                            }}
                        </Form.Item>
                        <Form.Item
                            noStyle
                            shouldUpdate={(prevValues, currentValues) =>
                                prevValues.statusByReviewer !==
                                currentValues.statusByReviewer
                            }
                        >
                            {({ getFieldValue }) => {
                                return getFieldValue("statusByReviewer") ===
                                    "OBSERVADO" ? (
                                    <Form.Item
                                        name="observationByReviewer"
                                        label="Observaciones"
                                        dependencies={["statusByReviewer"]}
                                        // rules={[
                                        //     ({ getFieldValue }) => ({
                                        //         validator(_, value) {
                                        //             if (
                                        //                 getFieldValue(
                                        //                     "statusByReviewer"
                                        //                 ) === "OBSERVADO" &&
                                        //                 (!value ||
                                        //                     value.length === 0)
                                        //             ) {
                                        //                 return Promise.reject(
                                        //                     new Error(
                                        //                         "Ingrese una observación"
                                        //                     )
                                        //                 );
                                        //             }
                                        //             return Promise.resolve();
                                        //         },
                                        //     }),
                                        // ]}
                                    >
                                        <Input.TextArea
                                            placeholder="Ingrese una observación"
                                            maxLength={255}
                                            showCount
                                        />
                                    </Form.Item>
                                ) : null;
                            }}
                        </Form.Item>
                    </div>
                </Form>
            </Modal>
            <div>
                <Button
                    icon={<EditOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                    disabled={disabled}
                />
            </div>
        </div>
    );
};
