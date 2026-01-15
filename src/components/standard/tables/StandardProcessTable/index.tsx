import { renderStatusStandard } from "@/components/general/renders";
import { AuthContext } from "@/context/auth";
import {
    listStandardDocumentStatus,
    listStandardStatus,
} from "@/helpers/variables/standard";
import { useAxiosStandardProcesses } from "@/hooks/standard/useAxiosStandardProcesses";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { IStandardProcess } from "@/interfaces/standard/standardProcess";
import { EyeOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import {
    Button,
    Form,
    Input,
    Popconfirm,
    Select,
    Space,
    Switch,
    Table,
    message,
} from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";

interface Props {
    standardProceses: IStandardProcess[];
    loading: boolean;
    page: number;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    count: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    size?: SizeType;
}

export const StandardProcessTable = ({
    count,
    loading,
    page,
    standardProceses,
    setChanges,
    setPage,
    size = "middle",
}: Props) => {
    const { width } = useWindowSize();
    const { user } = useContext(AuthContext);
    const { users, getFiltered } = useAxiosUsers();
    const [form] = Form.useForm();

    const [editingRow, setEditingRow] = useState<number | null>(null);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [loadingUpload, setLoadingUpload] = useState(false);

    const { edit } = useAxiosStandardProcesses();

    // Editar Fila
    const editRow = (record: IStandardProcess) => {
        form.setFieldsValue(record);
        setEditingRow(record.id);
    };
    const isEditing = (record: IStandardProcess) => record.id === editingRow;

    const cancelEditRow = () => {
        setEditingRow(null);
    };

    const saveRow = async (record: IStandardProcess) => {
        if (!user?.id) {
            cancelEditRow();
            return;
        }
        try {
            const response = await form.validateFields();
            if (response?.errorFields) return;
            setLoadingUpload(true);
            const body = {
                observations: response?.observations,
                status: response?.status,
            };
            if (!record.id) return;
            const { status } = await edit(record.id, body);
            if (status) setLoadingUpload(false);
            if (status == 200) {
                setChanges((prev) => !prev);
                message.success("Proceso editado correctamente");
                cancelEditRow();
            }
            setLoadingUpload(false);
        } catch (error) {
            setLoadingUpload(false);
            console.log("Validation error", error);
        }
    };

    const columns: ColumnsType<IStandardProcess> = [
        {
            key: "order",
            dataIndex: "order",
            title: "N",
            width: "3rem",
            render(value, record, index) {
                return <div>{record?.processModel?.order}</div>;
            },
        },
        {
            key: "startDate",
            dataIndex: "startDate",
            title: "Fecha de inicio",
            render(value, record, index) {
                return (
                    <div>
                        {record?.startDate
                            ? dayjs(record?.startDate).format("DD/MM/YYYY")
                            : "No definido"}
                    </div>
                );
            },
        },
        {
            key: "endDate",
            dataIndex: "endDate",
            title: "Fecha de fin",
            render(value, record, index) {
                return (
                    <div style={{ fontWeight: 600 }}>
                        {record?.endDate
                            ? dayjs(record?.endDate).format("DD/MM/YYYY")
                            : "No definido"}
                    </div>
                );
            },
        },
        {
            key: "process",
            dataIndex: "process",
            title: "Proceso",
            render(value, record, index) {
                return <div>{record?.processModel?.name}</div>;
            },
        },
        {
            key: "reviewBy",
            dataIndex: "reviewBy",
            title: "Encargado",
            render(value, record, index) {
                return (
                    <div>{`${record?.reviewByModel?.firstName || ""} ${
                        record?.reviewByModel?.lastName || ""
                    } ${record?.reviewByModel?.middleName || ""}`}</div>
                );
            },
        },
        {
            key: "status",
            dataIndex: "status",
            title: "Estado",
            render(value, record, index) {
                return isEditing(record) ? (
                    <Space direction="vertical" size={0}>
                        <Form.Item
                            name="status"
                            style={{ margin: 0 }}
                            rules={[
                                {
                                    required: false,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <Select
                                style={{ width: "100%" }}
                                value={value}
                                size="small"
                                /* loading = { loadingValidationButton } */
                                onChange={(v) => {}}
                            >
                                {listStandardDocumentStatus.map((i) => (
                                    <Select.Option key={i.id} id={i.id}>
                                        {renderStatusStandard[i.name]}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Space>
                ) : (
                    <Space direction="vertical" size={0}>
                        <div>{renderStatusStandard[value]}</div>
                    </Space>
                );
            },
        },
        // {
        //     key: "observations",
        //     dataIndex: "observations",
        //     title: "Observaciones",
        //     render(value, record, index) {
        //         return isEditing(record) ? (
        //             <Form.Item
        //                 name="observations"
        //                 style={{ margin: 0 }}
        //                 dependencies={["status"]}
        //                 rules={[
        //                     ({ getFieldValue }) => ({
        //                         validator(_, value) {
        //                             if (
        //                                 getFieldValue("status") ==
        //                                     "OBSERVADO" &&
        //                                 !value
        //                             ) {
        //                                 return Promise.reject(
        //                                     new Error("Este campo es requerido")
        //                                 );
        //                             }
        //                             return Promise.resolve();
        //                         },
        //                     }),
        //                 ]}
        //             >
        //                 <Input.TextArea showCount maxLength={255} />
        //             </Form.Item>
        //         ) : (
        //             <div>{value}</div>
        //         );
        //     },
        // },
        // {
        //     key: "options",
        //     title: "Opciones",
        //     dataIndex: "options",
        //     align: "center",
        //     render(value, record, index) {
        //         if (isEditing(record)) {
        //             return (
        //                 <Space>
        //                     <Button
        //                         type="primary"
        //                         onClick={() => saveRow(record)}
        //                         loading={loadingUpload}
        //                         size="small"
        //                     >
        //                         Guardar
        //                     </Button>
        //                     <Button onClick={cancelEditRow} size="small">
        //                         Cancelar
        //                     </Button>
        //                 </Space>
        //             );
        //         }

        //         return (
        //             <Space>
        //                 {(user?.role == "ADMIN" ||
        //                     user?.role == "COORDINADOR") && (
        //                     <Button
        //                         onClick={() => editRow(record)}
        //                         size="small"
        //                     >
        //                         Editar
        //                     </Button>
        //                 )}
        //             </Space>
        //         );
        //     },
        // },
    ];

    useEffect(() => {
        if (!user?.id) return;
        getFiltered({ filter: { pk: user.id } }, 1);
    }, [user]);

    return (
        <div style={{ overflow: "auto" }}>
            <Form form={form} component={false}>
                <Table
                    dataSource={standardProceses}
                    columns={columns}
                    loading={loading}
                    size={width < 678 ? "small" : size}
                    /* pagination={{
						defaultPageSize: 10,
						total: count,
						showSizeChanger: false,
						current: page,
					}} */
                    pagination={false}
                    scroll={{ x: true }}
                    /* onChange={({ current = 1 }) => {
						setPage(current);
					}} */
                />
            </Form>
        </div>
    );
};
