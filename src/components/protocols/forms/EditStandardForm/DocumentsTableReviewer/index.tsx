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
import { URL_MEDIA } from "@/helpers/variables/urls";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { ModalToReview } from "./ModalToReview";
import { AuthContext } from "@/context/auth";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers"; // Asumiendo que tienes un hook para las llamadas API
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
    standardDocuments: IStandardDocument[];
    loading: boolean;
    standard: IStandard;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    userRevisionId?: number;
    setForceUpdate: React.Dispatch<React.SetStateAction<number>>;
}

export const DocumentsTableReviewer = ({
    form,
    standardDocuments,
    loading,
    standard,
    setChanges,
    userRevisionId,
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

    const cancelReview = async () => {
        if (!standard.id) return;
        setLoadingCancel(true);
        try {
            const { status: statusStandard, fieldsErrors } = await editStandard(
                standard.id,
                { process: 2 }
            );
            if (statusStandard === 200) {
                const { status: statusSP, fieldsErrors: feSP } = await editSP(
                    standardProcesses[0]?.id,
                    { status: "PENDIENTE" }
                );
                if (statusSP === 200) {
                    message.success("Se retornó al proceso de Revisión");
                }
                setChanges((prev) => !prev);
                setForceUpdate((prev) => prev + 1);
            } else if (fieldsErrors) {
                form.setFields(fieldsErrors);
            }
        } catch (error) {
            message.error("Error al retornar al proceso de revisión");
        } finally {
            setLoadingCancel(false);
        }
    };

    useEffect(() => {
        getFilteredStandardsProcess(
            {
                filter: { standard: standard?.id, process__order: 2 },
            },
            1
        );
    }, [standard]);

    const allAccepted = standardDocuments.every(
        (doc) => doc.statusByReviewer === "ACEPTADO"
    );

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
            key: "statusByReviewer",
            dataIndex: "statusByReviewer",
            title: "Estado de Revisión",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        {renderStatusStandardDocument[record.statusByReviewer]}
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
                                        {userContext?.team === 3 ? (
                                            <Button
                                                disabled
                                                type="link"
                                                icon={<FileOutlined />}
                                            />
                                        ) : (
                                            <Button
                                                type="link"
                                                icon={<FileOutlined />}
                                            />
                                        )}
                                    </Link>
                                    {(record.statusByReviewer === "OBSERVADO" ||
                                        record.statusByReviewer ===
                                            "PENDIENTE") &&
                                        record.attachmentObservedReviewer &&
                                        standard?.user === userContext?.id &&
                                        standard?.status === "OBSERVADO" && (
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
            key: "attachmentObservedReviewer",
            dataIndex: "attachmentObservedReviewer",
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
                                {record.statusByReviewer === "OBSERVADO" ? (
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
            key: "observationByReviewer",
            dataIndex: "observationByReviewer",
            title: "Observaciones",
            align: "center",
            render(value, record, index) {
                return <div>{allAccepted ? "-" : value || "-"}</div>;
            },
        },
    ];

    if (
        (standard?.processModel?.order === 2 && userContext?.team === 2) ||
        userContext?.role === "ADMIN"
    ) {
        columns.push({
            key: "options",
            title: "Opciones",
            dataIndex: "options",

            align: "center",
            render(value, record, index) {
                return (
                    <Space>
                        <ModalToReview
                            record={record}
                            setChanges={setChanges}
                            disabled={userRevisionId !== userContext?.id}
                        />
                    </Space>
                );
            },
        });
    }

    return (
        <Card
            hoverable
            title={<TitleCard title="REVISIÓN" />}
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
                standardProcesses[0]?.reviewByModel?.id === userContext?.id &&
                standard?.status !== "FINALIZADO" && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: "16px",
                        }}
                    >
                        <Popconfirm
                            title="¿Estás seguro de cancelar la revisión?"
                            onConfirm={cancelReview}
                            okText="Sí"
                            cancelText="No"
                        >
                            <Button
                                type="default"
                                loading={loadingCancel}
                                danger
                            >
                                Cancelar Revisión
                            </Button>
                        </Popconfirm>
                    </div>
                )}
        </Card>
    );
};
