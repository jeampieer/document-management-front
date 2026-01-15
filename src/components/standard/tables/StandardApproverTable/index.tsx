import { renderStatusStandard } from "@/components/general/renders";
import { AuthContext } from "@/context/auth";
import {
    listAppoverStatus,
    listStandardDocumentStatus,
} from "@/helpers/variables/standard";
import { useAxiosStandardUsers } from "@/hooks/standard";
import { useAxiosStandardProcesses } from "@/hooks/standard/useAxiosStandardProcesses";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { IStandardUser } from "@/interfaces/standard";
import { Button, Form, Input, Select, Space, Table, message } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { ColumnsType } from "antd/es/table";
import React, { useContext, useEffect, useState } from "react";

interface Props {
    standardUsers: IStandardUser[];
    loading: boolean;
    page: number;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    count: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    size?: SizeType;
}

export const StandardApproverTable = ({
    count,
    loading,
    page,
    standardUsers,
    setChanges,
    setPage,
    size = "middle",
}: Props) => {
    const { width } = useWindowSize();
    const { user } = useContext(AuthContext);
    const { users, getFiltered } = useAxiosUsers();
    const { create: createSU, edit } = useAxiosStandardUsers();
    const [form] = Form.useForm();

    const [editingRow, setEditingRow] = useState<number | null>(null);
    const [loadingUpload, setLoadingUpload] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

    // Editar Fila
    const editRow = (record: IStandardUser) => {
        form.setFieldsValue(record);
        setEditingRow(record.id);
    };
    const isEditing = (record: IStandardUser) => record.id === editingRow;

    const cancelEditRow = () => {
        setEditingRow(null);
    };

    const saveRow = async (record: IStandardUser) => {
        if (!user?.id || !selectedUserId) {
            cancelEditRow();
            message.error("Debe seleccionar un usuario antes de guardar.");
            return;
        }
        try {
            const response = await form.validateFields();
            if (response?.errorFields) return;
            //setLoadingUpload(true);
            const body = {
                review_by: user.id,
                observations: response?.observations,
                status: response?.status,
            };
            if (!record.id) return;
            const { status } = await edit(record.id, body);
            if (status) setLoadingUpload(false);
            if (status == 200) {
                if (!record.order) return;
                const bodyNewSU = {
                    order: record.order + 1,
                    user: selectedUserId,
                    standard: standardUsers[0]?.standard,
                };
                const { status: statusNewSU } = await createSU(bodyNewSU);
                if (statusNewSU === 201) {
                    setChanges((prev) => !prev);
                    message.success("Proceso editado correctamente");
                    cancelEditRow();
                }
            }
        } catch (error) {
            console.log("Validation error", error);
        }
    };

    const columns: ColumnsType<IStandardUser> = [
        {
            key: "order",
            dataIndex: "order",
            title: "N",
            width: "3rem",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
        {
            key: "user",
            dataIndex: "user",
            title: "Aprobador",
            render(value, record, index) {
                return (
                    <div>{`${record?.userModel?.firstName || ""} ${
                        record?.userModel?.lastName || ""
                    } ${
                        record?.userModel?.middleName || ""
                    }`}</div>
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
                                {listAppoverStatus.map((i) => (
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
        {
            key: "observations",
            dataIndex: "observations",
            title: "Observaciones",
            render(value, record, index) {
                return isEditing(record) ? (
                    <Form.Item
                        name="observations"
                        style={{ margin: 0 }}
                        dependencies={["status"]}
                        rules={[
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (
                                        getFieldValue("status") ==
                                            "OBSERVADO" &&
                                        !value
                                    ) {
                                        return Promise.reject(
                                            new Error("Este campo es requerido")
                                        );
                                    }
                                    return Promise.resolve();
                                },
                            }),
                        ]}
                    >
                        <Input.TextArea showCount maxLength={255} />
                    </Form.Item>
                ) : (
                    <div>{value}</div>
                );
            },
        },
        {
            key: "userApprov",
            dataIndex: "userApprov",
            title: "Asignar aprobador",
            render(value, record, index) {
                return isEditing(record) ? (
                    <Form.Item
                        name="userApprov"
                        style={{ margin: 0 }}
                        rules={[
                            {
                                required: true,
                                message:
                                    "Debe seleccionar un usuario aprobador",
                            },
                        ]}
                    >
                        <Select
                            value={selectedUserId}
                            onChange={(value) => setSelectedUserId(value)}
                        >
                            {users.map((user) => (
                                <Select.Option key={user.id} value={user.id}>
                                    {`${user.firstName} ${user.lastName} ${user.middleName}`}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                ) : (
                    <div></div>
                );
            },
        },
        {
            key: "options",
            title: "Opciones",
            dataIndex: "options",
            align: "center",
            render(value, record, index) {
                if (isEditing(record)) {
                    return (
                        <Space>
                            <Button
                                type="primary"
                                onClick={() => saveRow(record)}
                                loading={loadingUpload}
                                size="small"
                            >
                                Guardar
                            </Button>
                            <Button onClick={cancelEditRow} size="small">
                                Cancelar
                            </Button>
                        </Space>
                    );
                }

                return (
                    <Space>
                        {(user?.role == "ADMIN" ||
                            user?.role == "COORDINADOR") && (
                            <Button
                                onClick={() => editRow(record)}
                                size="small"
                            >
                                Editar
                            </Button>
                        )}
                        {user?.role == "STAFF" && user != undefined && (
                            <Button
                                onClick={() => editRow(record)}
                                size="small"
                            >
                                Editar
                            </Button>
                        )}
                    </Space>
                );
            },
        },
    ];

    useEffect(() => {
        getFiltered({ filter: { state: true } });
    }, []);

    return (
        <div style={{ overflow: "auto" }}>
            <Form form={form} component={false}>
                <Table
                    dataSource={standardUsers}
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
