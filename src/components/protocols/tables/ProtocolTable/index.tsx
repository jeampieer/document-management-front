import {
    renderStatusStandard,
    renderTypesStandard,
} from "@/components/general/renders";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { IStandard, Status } from "@/interfaces/standard";
import {
    EyeOutlined,
    DeleteOutlined,
    QuestionCircleOutlined,
    ContainerOutlined,
} from "@ant-design/icons";
import {
    Button,
    Popconfirm,
    Popover,
    Space,
    Switch,
    Table,
    Tag,
    Tooltip,
    message,
} from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import Link from "next/link";
import React, { use, useContext, useState } from "react";
import { SummaryPicProcessesProgress } from "../../components/SummaryStandardProcessesProgress";
import { PercentagePicProcessesProgress } from "../../components/PercentageStandardProcessesProgress";
import { ViewStandardDocumentsModal } from "../../modals/ViewStandardDocuments";
import { EditStandardModal } from "../../modals/EditStandardModal";
import { AuthContext } from "@/context/auth";
import { EditProcessModal } from "../../modals/EditProcessModal";

interface Props {
    standards: IStandard[];
    loading: boolean;
    page: number;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    count: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    size?: SizeType;
}

export const ProtocolTable = ({
    count,
    loading,
    page,
    standards,
    setChanges,
    setPage,
    size = "middle",
}: Props) => {
    const { user } = useContext(AuthContext);
    const { width } = useWindowSize();
    const { edit } = useAxiosStandards();

    const handleDelete = async (record: IStandard) => {
        const body = { state: !record.state, status: "RECHAZADO" as Status };
        const result = await edit(record.id, body);
        if (result.status === 200) {
            setChanges((prev) => !prev); // Actualizar el estado para volver a cargar los datos
        }
    };
    function formatMovement(value: number) {
        let number = value;
        let result = number.toString().padStart(5, "0");
        return `STD-${result}`;
    }
    function formatProtocol(value: number) {
        let number = value;
        let result = number.toString().padStart(5, "0");
        return `PTL-${result}`;
    }

    // console.log("currentTab", currentTab);

    const columns: ColumnsType<IStandard> = [
        {
            key: "id",
            dataIndex: "id",
            title: "ID",
            render(value, record, index) {
                return <div>{formatProtocol(value)}</div>;
            },
        },
        {
            key: "standard",
            dataIndex: "standard",
            title: "Estándar",
            render(value, record, index) {
                return (
                    <div>
                        {value
                            ? `${formatMovement(value)} | ${
                                  record.protocolStandardListName
                              }`
                            : ""}
                    </div>
                );
            },
        },
        {
            key: "startDatetime",
            dataIndex: "startDatetime",
            title: "Fecha de Inicio",
            render(value, record, index) {
                return <div>{value && dayjs(value).format("DD/MM HH:mm")}</div>;
            },
        },
        {
            key: "user",
            dataIndex: "user",
            title: "Nombres y Apellidos",
            render(value, record) {
                return (
                    <div>
                        {`${record?.userModel?.firstName} ${record?.userModel?.lastName} ${record?.userModel?.middleName}`}
                    </div>
                );
            },
        },
        {
            key: "standardList",
            dataIndex: "standardList",
            title: "Protocolo",
            render(value, record) {
                return <div>{record.standardListModel?.name}</div>;
            },
        },
        {
            key: "process",
            dataIndex: "process",
            title: "Proceso",
            align: "center",
            render(value, record) {
                return (
                    <Space direction="vertical">
                        <Popover
                            title="Progreso"
                            content={
                                <SummaryPicProcessesProgress
                                    standard={record}
                                />
                            }
                        >
                            <Tag color="blue">{record.processModel?.name}</Tag>
                        </Popover>
                        <PercentagePicProcessesProgress standard={record} />
                    </Space>
                );
            },
        },
        {
            key: "status",
            dataIndex: "status",
            title: "Estado",
            render(value, record) {
                return <div>{renderStatusStandard[value]}</div>;
            },
        },
        // {
        //     key: "options",
        //     title: "Elaboración",
        //     dataIndex: "options",
        //     align: "center",
        //     render(value, record, index) {
        //         return (
        //             <Space>
        //                 {record.processModel?.order === 1 ? (
        //                     <Tooltip title="Ver documentos adicionales">
        //                         <Link href={`/documents/formats/${record.id}`}>
        //                             <Button
        //                                 type="primary"
        //                                 icon={<ContainerOutlined />}
        //                             ></Button>
        //                         </Link>
        //                     </Tooltip>
        //                 ) : (
        //                     <Button
        //                         type="primary"
        //                         disabled
        //                         icon={<ContainerOutlined />}
        //                     ></Button>
        //                 )}
        //             </Space>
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
                        {record.processModel?.order !== 1 ? (
                            <>
                                <Link href={`/protocols/edit/${record.id}`}>
                                    <Button
                                        icon={<EyeOutlined />}
                                        type="primary"
                                    ></Button>
                                </Link>
                                {record.status === "FINALIZADO" && (
                                    <ViewStandardDocumentsModal
                                        standard={record}
                                    />
                                )}
                            </>
                        ) : (
                            <Button
                                icon={<EyeOutlined />}
                                type="primary"
                                disabled
                            ></Button>
                        )}
                        {(user?.role === "COORDINADOR" ||
                            user?.role === "ADMIN") &&
                            (record.status !== "FINALIZADO" ||
                                record.state == false) && (
                                <EditStandardModal
                                    setChanges={setChanges}
                                    record={record}
                                />
                            )}
                        {(user?.role === "COORDINADOR" ||
                            user?.role === "ADMIN") && (
                            <EditProcessModal
                                setChanges={setChanges}
                                record={record}
                            />
                        )}
                        {/* MODIFICAR ADMIN POR TEAM DEL ELABORADOR */}
                    </Space>
                );
            },
        },
    ];

    if (
        user?.team === 1 ||
        user?.role === "COORDINADOR" ||
        user?.role === "ADMIN"
    ) {
        columns.push({
            key: "elaboration",
            title: "Elaboración",
            dataIndex: "elaboration",
            align: "center",
            render(value, record, index) {
                return (
                    <Space>
                        {record.processModel?.order === 1 ? (
                            <Tooltip title="Ver documentos adicionales">
                                <Link
                                    href={`/documents/formatProtocol/${record.id}`}
                                >
                                    <Button
                                        type="primary"
                                        icon={<ContainerOutlined />}
                                    ></Button>
                                </Link>
                            </Tooltip>
                        ) : (
                            <Button
                                type="primary"
                                disabled
                                icon={<ContainerOutlined />}
                            ></Button>
                        )}
                    </Space>
                );
            },
        });
    }

    if (user?.role === "COORDINADOR" || user?.role === "ADMIN") {
        columns.push({
            key: "delete",
            title: "Eliminar",
            dataIndex: "delete",
            align: "center",
            render(value, record, index) {
                // if (currentTab !== 'EliminadoTab'){
                return (
                    <Popconfirm
                        title="¿Estás seguro de eliminar este standard?"
                        onConfirm={() => handleDelete(record)}
                        okText="Sí"
                        cancelText="No"
                        icon={
                            <QuestionCircleOutlined style={{ color: "red" }} />
                        }
                    >
                        {record.status === "FINALIZADO" ? (
                            <Button
                                icon={<DeleteOutlined />}
                                type="primary"
                                danger
                                disabled
                            ></Button>
                        ) : (
                            <Button
                                icon={<DeleteOutlined />}
                                type="primary"
                                danger
                            ></Button>
                        )}
                    </Popconfirm>
                );
                // };
            },
        });
    }

    return (
        <div style={{ overflow: "auto" }}>
            <Table
                dataSource={standards}
                columns={columns}
                loading={loading}
                size={width < 678 ? "small" : size}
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
