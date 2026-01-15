import { useAxiosDocuments } from "@/hooks/documents/useAxiosDocuments";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { IDocument } from "@/interfaces/documents";
import {
    DeleteOutlined,
    FileDoneOutlined,
    FileOutlined,
    QuestionCircleOutlined,
} from "@ant-design/icons";
import { Button, Popconfirm, Space, Switch, Table, message } from "antd";
import { ColumnsType } from "antd/es/table";
import React, { useContext, useState } from "react";
import { EditDocumentModal } from "../../modals/EditDocumentModal";
import { renderDocTypes } from "@/helpers/documents";
import Link from "next/link";
import { URL_MEDIA } from "@/helpers/variables/urls";
import { useAxiosStandardDocuments } from "@/hooks/standard";
import { IStandard, IStandardDocument } from "@/interfaces/standard";
import { AddDocumentObservedModal } from "../../modals/AddDocumentObservedModal";
import { AddDocumentCompletedModal } from "../../modals/AddDocumentCompletedModal";
import { AuthContext } from "@/context/auth";
// import { AddNewDocumentVersionModal } from "../../modals/AddNewDocumentVersionModal";

interface Props {
    documents: IStandardDocument[];
    loading: boolean;
    page: number;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    count: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    standard?: IStandard;
}

export const DocumentTable = ({
    count,
    loading,
    page,
    documents,
    setChanges,
    setPage,
    standard,
}: Props) => {
    const { user } = useContext(AuthContext);
    const { width } = useWindowSize();

    const [confirmLoading, setConfirmLoading] = useState(false);

    const { edit, remove } = useAxiosStandardDocuments();

    const handleDelete = async (record: IStandardDocument) => {
        const result = await remove(record.id);
        if (result.status === 200) {
            message.success("Se eliminó el documento correctamente");
            setChanges((prev) => !prev); // Actualizar el estado para volver a cargar los datos
        }
    };

    const columns: ColumnsType<IStandardDocument> = [
        {
            key: "name",
            dataIndex: "name",
            title: "Nombre",
            render(value, record, index) {
                // Aplica un estilo diferente si el documento es principal
                const style = record.type
                    ? { fontWeight: "bold", color: "#1890ff" } // estilo para documentos principales
                    : { fontWeight: "normal" }; // estilo para documentos anexos

                return <div style={style}>{value}</div>;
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
        //                     "Sin formato"
        //                 )}
        //             </div>
        //         );
        //     },
        // },

        // {
        //     key: "attachment_observed",
        //     dataIndex: "attachmentObserved",
        //     title: "Formato Observado",
        //     align: "center",
        //     render(value, record, index) {
        //         return (
        //             <div>

        //                 <Space>
        //                     { value && (
        //                         <Link href={`${URL_MEDIA}${value}`} target='_blank'>
        //                             <Button type='link'
        //                                 icon={<FileOutlined/>}
        //                             >

        //                             </Button>
        //                         </Link>
        //                     )}
        //                     <AddDocumentObservedModal
        //                         setChanges={setChanges}
        //                         record={record}
        //                     />
        //                 </Space>
        //             </div>
        //         );
        //     },
        // },

        {
            key: "attachment_completed",
            dataIndex: "attachmentCompleted",
            title: "Documento Terminado",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        <Space>
                            {value && (
                                <Link
                                    href={`${URL_MEDIA}${value}`}
                                    target="_blank"
                                >
                                    <Button
                                        type="link"
                                        icon={<FileOutlined />}
                                    ></Button>
                                </Link>
                            )}
                            {user?.team === 1 && (
                                <AddDocumentCompletedModal
                                    setChanges={setChanges}
                                    record={record}
                                />
                            )}
                        </Space>
                    </div>
                );
            },
        },
        {
            key: "type",
            dataIndex: "type",
            title: "Tipo",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        {value
                            ? `${
                                  standard?.isProtocol
                                      ? "Protocolo"
                                      : "Estándar"
                              }`
                            : "Anexo"}
                    </div>
                );
            },
        },

        // {
        //     key: "state",
        //     title: "Activo",
        //     dataIndex: "state",
        //     width: "2rem",
        //     render(value, record) {
        //         return (
        //             <div>
        //                 <Popconfirm
        //                     title="¿Seguro de cambiar el estado?"
        //                     onConfirm={() => onEditActivation(record)}
        //                     icon={
        //                         <QuestionCircleOutlined
        //                             style={{ color: "red" }}
        //                         />
        //                     }
        //                     okButtonProps={{
        //                         loading: confirmLoading,
        //                     }}
        //                 >
        //                     <Switch
        //                         size={width < 678 ? "small" : "default"}
        //                         checked={value}
        //                     />
        //                 </Popconfirm>
        //             </div>
        //         );
        //     },
        // },

        // {
        //     key: "type",
        //     title: "Achivo principal",
        //     dataIndex: "type",
        //     width: "2rem",
        //     render(value, record) {
        //         return (
        //             <div>
        //                 <Popconfirm
        //                     title="¿Seguro de cambiar el tipo?"
        //                     onConfirm={() => onEditActivation(record)}
        //                     icon={
        //                         <QuestionCircleOutlined
        //                             style={{ color: "red" }}
        //                         />
        //                     }
        //                     okButtonProps={{
        //                         loading: confirmLoading,
        //                     }}
        //                 >
        //                     <Switch
        //                         size={width < 678 ? "small" : "default"}
        //                         checked={value}
        //                     />
        //                 </Popconfirm>
        //             </div>
        //         );
        //     },
        // },

        {
            key: "options",
            title: "Opciones",
            dataIndex: "options",
            align: "center",
            render(value, record, index) {
                return (
                    <Space>
                        {(user?.team === 1 || user?.role === "ADMIN") && (
                            <>
                                <EditDocumentModal
                                    setChanges={setChanges}
                                    record={record}
                                    standard={standard}
                                />
                                <Popconfirm
                                    title="¿Estás seguro de eliminar este documento?"
                                    onConfirm={() => handleDelete(record)}
                                    okText="Aceptar"
                                    cancelText="No"
                                    icon={
                                        <QuestionCircleOutlined
                                            style={{ color: "red" }}
                                        />
                                    }
                                >
                                    <Button
                                        icon={<DeleteOutlined />}
                                        type="primary"
                                        danger
                                    ></Button>
                                </Popconfirm>
                            </>
                        )}
                    </Space>
                );
            },
        },
    ];

    return (
        <div style={{ overflow: "auto" }}>
            <Table
                dataSource={documents}
                columns={columns}
                loading={loading}
                size={width < 678 ? "small" : "middle"}
                pagination={{
                    defaultPageSize: 10,
                    total: count,
                    showSizeChanger: false,
                    current: page,
                }}
                scroll={{ x: true }}
                onChange={({ current = 1 }) => {
                    setPage(current);
                }}
            />
        </div>
    );
};
