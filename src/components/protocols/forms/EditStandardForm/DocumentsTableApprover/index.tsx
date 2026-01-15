import {
    Button,
    Card,
    Form,
    FormInstance,
    Popconfirm,
    Space,
    Table,
    Upload,
    message,
} from "antd";
import React, { useContext, useEffect, useState } from "react";
import styles from "./styles.module.css";
import { IStandardDocument } from "@/interfaces/standard/standardDocument";
import { ColumnsType } from "antd/es/table";
import {
    renderStatusStandard,
    renderStatusStandardDocument,
} from "@/components/general/renders";
import Link from "next/link";
import {
    FileDoneOutlined,
    FileOutlined,
    UploadOutlined,
} from "@ant-design/icons";
import { useAxiosStandardDocuments } from "@/hooks/standard/useAxiosStandardDocuments";
import { URL_MEDIA } from "@/helpers/variables/urls";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { ModalToApprover } from "./ModalToApprover";
import { AuthContext } from "@/context/auth";
import { IStandard } from "@/interfaces/standard";
import { EditDocumentCompletedModal } from "./EditDocumentCompletedModal";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";

const TitleCard = ({ title }: { title: string }) => {
    return (
        <div style={{ width: "100%", display: "flex" }}>
            <span
                style={{
                    textTransform: "uppercase",
                    color: "var(--main-color)",
                    fontWeight: 600,
                }}
            >
                {title}
            </span>
        </div>
    );
};

interface Props {
    form: FormInstance<any>;
    standard: IStandard;
    userApproverId?: number;
    standardDocuments: IStandardDocument[];
    loading: boolean;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    setForceUpdate: React.Dispatch<React.SetStateAction<number>>;
}

export const DocumentsTableApprover = ({
    form,
    standard,
    userApproverId,
    standardDocuments,
    loading,
    setChanges,
    setForceUpdate,
}: Props) => {
    const { user: userContext } = useContext(AuthContext);
    const { width } = useWindowSize();

    const [loadingCancel, setLoadingCancel] = useState(false);

    const { edit: editStandard } = useAxiosStandards();
    const {
        standardProcesses,
        getFiltered: getFilteredStandardsProcess,
        edit: editSP,
    } = useAxiosStandardProcesses();

    const cancelApprov = async () => {
        if (!standard.id) return;
        setLoadingCancel(true);
        try {
            const { status: statusStandard, fieldsErrors } = await editStandard(
                standard.id,
                { process: 3, status: "PENDIENTE" }
            );
            if (statusStandard === 200) {
                const { status: statusSP, fieldsErrors: feSP } = await editSP(
                    standardProcesses[0]?.id,
                    { status: "PENDIENTE" }
                );
                if (statusSP === 200) {
                    message.success("Se retornó al proceso de Aprobación");
                }
                setChanges((prev) => !prev);
                setForceUpdate((prev) => prev + 1);
            } else if (fieldsErrors) {
                form.setFields(fieldsErrors);
            }
        } catch (error) {
            message.error("Error al retornar al proceso de aprobación");
        } finally {
            setLoadingCancel(false);
        }
    };

    useEffect(() => {
        getFilteredStandardsProcess(
            {
                filter: { standard: standard?.id, process__order: 3 },
            },
            1
        );
    }, [standard]);

    const columns: ColumnsType<IStandardDocument> = [
        {
            key: "name",
            dataIndex: "name",
            title: "Nombre",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
        {
            key: "statusByApprover",
            dataIndex: "statusByApprover",
            title: "Estado de Aprobación",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        {renderStatusStandardDocument[record.statusByApprover]}
                    </div>
                );
            },
        },
        // {
        //     key: "formatAttachment",
        //     dataIndex: "formatAttachment",
        //     title: "Formato",
        //     align: "center",
        //     render(value, record, index) {
        //         return (
        //             <div>
        //                 {value ? (
        //                     <Link
        //                         href={`${URL_MEDIA}${value}` || "#"}
        //                         target="_blank"
        //                     >
        //                         <Button
        //                             type="link"
        //                             icon={<FileDoneOutlined />}
        //                         />
        //                     </Link>
        //                 ) : (
        //                     "-"
        //                 )}
        //             </div>
        //         );
        //     },
        // },
        {
            key: "attachmentCompleted",
            dataIndex: "attachmentCompleted",
            title: "Documento Terminado",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        <Space>
                            {value ? (
                                <>
                                    <Link
                                        href={`${URL_MEDIA}${value}` || "#"}
                                        target="_blank"
                                    >
                                        <Button
                                            type="link"
                                            icon={<FileOutlined />}
                                        />
                                    </Link>
                                    {(record.statusByApprover === "OBSERVADO" ||
                                        record.statusByApprover ===
                                            "PENDIENTE") &&
                                        record.attachmentObservedApprover &&
                                        standard?.user === userContext?.id && (
                                            <EditDocumentCompletedModal
                                                setChanges={setChanges}
                                                record={record}
                                            />
                                        )}
                                </>
                            ) : (
                                "-"
                            )}
                        </Space>
                    </div>
                );
            },
        },
        {
            key: "attachmentObservedApprover",
            dataIndex: "attachmentObservedApprover",
            title: "Documento Observado",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        {value ? (
                            <Link
                                href={`${URL_MEDIA}${value}` || "#"}
                                target="_blank"
                            >
                                {record.statusByApprover === "OBSERVADO" ? (
                                    <Button
                                        type="link"
                                        icon={<FileOutlined />}
                                    />
                                ) : (
                                    <Button
                                        disabled
                                        type="link"
                                        icon={<FileOutlined />}
                                    />
                                )}
                            </Link>
                        ) : (
                            "-"
                        )}
                    </div>
                );
            },
        },
        {
            key: "observationByApprover",
            dataIndex: "observationByApprover",
            title: "Observaciones",
            align: "center",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
    ];

    if (
        standard?.processModel?.order === 3 &&
        userContext?.team === 3 &&
        standard?.status !== "FINALIZADO"
    ) {
        columns.push({
            key: "options",
            title: "Opciones",
            dataIndex: "options",
            align: "center",
            render(value, record, index) {
                return (
                    <Space>
                        <ModalToApprover
                            record={record}
                            setChanges={setChanges}
                            disabled={userApproverId !== userContext?.id}
                        />
                    </Space>
                );
            },
        });
    }

    return (
        <Card
            hoverable
            title={<TitleCard title="APROBACIÓN" />}
            className={styles.container}
            size={width < 768 ? "small" : "default"}
        >
            <div style={{ overflow: "auto" }}>
                <Table
                    dataSource={standardDocuments}
                    columns={columns}
                    loading={loading}
                    size={"small"}
                    pagination={false}
                    scroll={{ x: true }}
                />
            </div>
            {standardProcesses[0]?.status === "ACEPTADO" &&
                standardProcesses[0]?.reviewByModel?.id === userContext?.id && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: "16px",
                        }}
                    >
                        <Popconfirm
                            title="¿Estás seguro de cancelar la aprobación?"
                            onConfirm={cancelApprov}
                            okText="Sí"
                            cancelText="No"
                        >
                            <Button
                                type="default"
                                loading={loadingCancel}
                                danger
                            >
                                Cancelar Aprobación
                            </Button>
                        </Popconfirm>
                    </div>
                )}
        </Card>
    );
};
