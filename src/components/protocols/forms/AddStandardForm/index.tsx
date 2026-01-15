import { AuthContext } from "@/context/auth";
import { useAxiosDocuments } from "@/hooks/documents/useAxiosDocuments";
import { Button, Form, Popconfirm, message } from "antd";
import { useRouter } from "next/router";
import React, { useContext, useEffect, useState } from "react";
import styles from "./styles.module.css";
import { DocumentsForm } from "./DocumentsForm";
// import { EmailsForm } from "./EmailsForm";
import { StandardFormatter } from "@/utils/formatters/standard";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { useAxiosStandardDocuments } from "@/hooks/standard/useAxiosStandardDocuments";
import { useAxiosProcesses } from "@/hooks/standard";
import { AreaForm } from "./AreaForm";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";

export const AddStandardForm = () => {
    const [form] = Form.useForm();
    const { user } = useContext(AuthContext);
    const router = useRouter();

    const [standardType, setStandardType] = useState<string>();
    const [isOldEnough, setIsOldEnough] = useState(true);

    const { users, getFiltered: getUsers } = useAxiosUsers();
    const { documents, getFiltered: getFilteredDocuments } =
        useAxiosDocuments();
    const { create: createStandard } = useAxiosStandards();
    const { create: createStandardDocument } = useAxiosStandardDocuments();
    const { processes, getFiltered: getProcesses } = useAxiosProcesses();
    const [open, setOpen] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);

    const onFinish = async (values: any) => {
        console.log("processes", processes);
        if (processes.length == 0) {
            console.log("processes", processes);
            message.error("No hay procesos creados en el sistema");
            return;
        }
        setConfirmLoading(true);
        const dataStandard = StandardFormatter.toDB(values);
        dataStandard.created_by = user?.id;
        // proceso necesario para crear Solicitud ESTÁNDAR
        dataStandard.process = processes[0].id;
        // dataStandard.start_datetime = new Date();

        const { status, newStandard, fieldsErrors } = await createStandard(
            dataStandard
        );
        if (status === 201) {
            // Creación de los documentos para el ESTÁNDAR
            if (documents.length > 0) {
                const standardDocuments = documents.map((i) => {
                    const formData = new FormData();
                    formData.append("document", `${i.id}`);
                    formData.append("standard", `${newStandard?.id}`);
                    if (values[`document-${i.id}`]?.length > 0)
                        formData.append(
                            "attachment",
                            values[`document-${i.id}`][0]?.originFileObj || null
                        );
                    return formData;
                });
                standardDocuments.forEach(async (formData, index) => {
                    const { status } = await createStandardDocument(formData);
                    if (
                        status === 201 &&
                        index == standardDocuments.length - 1
                    ) {
                        message.success(
                            "Creación del PROTOCOLO creado correctamente"
                        );
                        setConfirmLoading(false);
                        setOpen(false);
                        router.push("/standard/");
                        return;
                    }
                    if (
                        status != 201 &&
                        index == standardDocuments.length - 1
                    ) {
                        setConfirmLoading(false);
                        setOpen(false);
                        message.error(
                            "Error al crear documentos del Protocolo"
                        );
                    }
                });
            }

            return;
        }
        setConfirmLoading(false);
        setOpen(false);
        if (fieldsErrors) form.setFields(fieldsErrors);
        message.error("Error al crear Protocolo");
    };

    const showPopconfirm = () => {
        setOpen(true);
    };
    const handleOk = () => {
        form.submit();
        /* setTimeout(() => {
            setOpen(false);
            setConfirmLoading(false);
        }, 2000); */
    };

    const handleCancel = () => {
        setOpen(false);
    };

    useEffect(() => {
        getFilteredDocuments({ filter: { state: true } });
    }, []);

    useEffect(() => {
        getProcesses({ filter: { order: 2 } });
    }, []);

    useEffect(() => {
        if (router.query?.type && typeof router.query.type === "string") {
            setStandardType(router.query.type);
        }
    }, [router]);

    useEffect(() => {
        if (standardType) {
            console.log("type");
            form.setFieldValue("type", standardType);
        }
    }, [standardType]);

    return (
        <div>
            <Form
                name="AddStandardForm"
                layout="vertical"
                form={form}
                onFinish={onFinish}
                initialValues={{ type: standardType }}
            >
                <div className={styles.flex_v_1rem}>
                    <div className={styles.flex_v_1rem}>
                        {/* <div className={styles.grid_two_rows_responsive}>
                            <DriverInfoCard userId={userId} form={form} />
                            <DriverLicenseCard
                                userId={userId}
                                form={form}
                                setIsOldEnough={setIsOldEnough}
                                isOldEnough={isOldEnough}
                            />
                        </div> */}

                        <div>
                            <DocumentsForm form={form} />
                        </div>
                        {/* <div>
                            <EmailsForm
                                form={form}
                                driverEmail={users[0]?.email}
                            />
                        </div> */}
                    </div>
                    <div style={{ marginTop: "0.5rem" }}>
                        <Popconfirm
                            title="Guardar"
                            description="¿Está seguro de guardar la información?"
                            open={open}
                            onConfirm={handleOk}
                            okButtonProps={{ loading: confirmLoading }}
                            onCancel={handleCancel}
                        >
                            <Button
                                type="primary"
                                block
                                loading={confirmLoading}
                                onClick={showPopconfirm}
                                disabled={!isOldEnough}
                            >
                                Guardar
                            </Button>
                        </Popconfirm>
                    </div>
                </div>
            </Form>
        </div>
    );
};
