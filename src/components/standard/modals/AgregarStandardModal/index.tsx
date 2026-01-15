import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { IUser } from "@/interfaces/users";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import {
    Button,
    DatePicker,
    Form,
    Input,
    message,
    Modal,
    Select,
    Space,
    Upload,
    UploadFile,
} from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import React, { useContext, useEffect, useState } from "react";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { listStandard } from "@/helpers/variables/standard";
import { useAxiosProcesses, useAxiosStandardListUsers } from "@/hooks/standard";
import { StandardFormatter } from "@/utils/formatters/standard/standard";
import { AuthContext } from "@/context/auth";
import { UserInfo } from "@/components/users/components/UserInfo";
import dayjs from "dayjs";
import { IStandard } from "@/interfaces/standard";
import { useAxiosStandardLists } from "@/hooks/standard/userAxiosStandardList";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    size?: SizeType;
    name?: string;
}

export const AgregarStandardModal = ({
    setChanges,
    size = "middle",
    name = "Agregar",
}: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const { user: userContext } = useContext(AuthContext);
    const { user } = useContext(AuthContext);

    const [userVSelected, setUserVSelected] = useState(false);
    const [userListUserSelected, setListUserSelected] = useState<number>();

    const { create, getFiltered: getStandard } = useAxiosStandards();
    const { processes, getFiltered: getProcesses } = useAxiosProcesses();
    const [confirmLoading, setConfirmLoading] = useState(false);

    const {
        users,
        getFiltered: getFilteredUsers,
        loading: loadingUsers,
    } = useAxiosUsers();

    const {
        standardListUsers,
        getFiltered: getFilteredStandardListUsers,
        loading: loadingStandardListUsers,
    } = useAxiosStandardListUsers();

    const {
        standardLists,
        getFiltered: getFilteredStandardList,
        loading: loadingStandardList,
    } = useAxiosStandardLists();

    const [userSelected, setUserSelected] = useState<IUser>();
    const [standardListSelected, setStandardListSelected] = useState<IUser>();

    const [endDate, setEndDate] = useState<string>();

    const [startElaboration, setStartElaboration] = useState<string>();
    const [endElaboration, setEndElaboration] = useState<string>();
    const [startRevision, setStartRevision] = useState<string>();
    const [endRevision, setEndRevision] = useState<string>();
    const [startApproval, setStartApproval] = useState<string>();
    const [endApproval, setEndApproval] = useState<string>();

    const onFinish = async (values: any) => {
        try {
            setLoading(true);

            // Verificar si hay procesos disponibles
            if (processes.length === 0) {
                message.error("No hay procesos creados en el sistema");
                console.log("Error: No hay procesos disponibles", processes);
                setLoading(false);
                return;
            }

            setConfirmLoading(true);

            // Formatear los valores para la base de datos
            const dataStandard = StandardFormatter.toDB(values);
            console.log("values");
            console.log(values);
            dataStandard.created_by = user?.id;
            //   dataStandard.standard_list = standardListSelected?.id;
            dataStandard.process = processes[0].id;
            dataStandard.start_datetime = dayjs().format("YYYY-MM-DD HH:mm:ss");
            dataStandard.end_datetime = endApproval;

            dataStandard.start_elaboration = startElaboration;
            dataStandard.end_elaboration = endElaboration;
            dataStandard.start_revision = startRevision;
            dataStandard.end_revision = endRevision;
            dataStandard.start_approval = startApproval;
            dataStandard.end_approval = endApproval;

            // Formatear la fecha límite

            console.log("Data formateada:", dataStandard);

            const { status, fieldsErrors, newStandard } = await create(
                dataStandard
            );

            if (status === 201) {
                message.success("ESTÁNDAR creado correctamente");

                //

                form.resetFields();
                setUserSelected(undefined);
                setUserVSelected(false);

                setOpen(false);
                setChanges((prev) => !prev);
            } else if (fieldsErrors) {
                console.log("Errores de validación en campos:", fieldsErrors);
                form.setFields(fieldsErrors);
            } else {
                message.error("Error inesperado al crear el ESTÁNDAR");
            }
        } catch (error) {
            // Manejar errores
            console.error("Error en onFinish:", error);
            message.error("Error al crear el ESTÁNDAR");
        } finally {
            setLoading(false);
            setConfirmLoading(false);
        }
    };

    const [changesUsers, setChangesUsers] = useState(false);

    const [filters, setFilters] = useState<{}>({
        // filter: { role: "DRIVER", company: userContext?.company, state: true },
    });

    const [page, setPage] = useState(1);

    const [changesStandards, setChangesStandards] = useState(false);

    const closeModal = () => {
        setUserSelected(undefined);
        setUserVSelected(false);
        form.resetFields(); // Resetea los campos del formulario
        setOpen(false); // Cierra el modal
    };

    useEffect(() => {
        if (userListUserSelected) {
            getFilteredStandardList({
                filter: { users: userListUserSelected, type: "STANDARD" },
            });
        }
    }, [userListUserSelected]);

    useEffect(() => {
        getProcesses({ filter: { order: 1 } });
    }, []);

    useEffect(() => {
        getFilteredUsers({
            filter: {
                state: true,
                team: 1,
            },
        });
    }, []);

    const handleSave = () => {
        form.validateFields()
            .then((values) => {
                onFinish(values);
            })
            .catch((info) => {
                console.log("Validación fallida:", info);
            });
    };

    return (
        <div>
            <Modal
                title="AGREGAR NUEVO ESTÁNDAR"
                open={open}
                onCancel={closeModal}
                onOk={handleSave}
                confirmLoading={loading}
                width={"64rem"}
                // maskClosable={false}

                footer={[
                    <Button key="cancel" onClick={closeModal}>
                        Cancelar
                    </Button>,
                    <Button
                        key="save"
                        type="primary"
                        onClick={handleSave}
                        loading={loading}
                    >
                        Guardar
                    </Button>,
                ]}
            >
                <Space direction="vertical" style={{ width: "100%" }}>
                    <Form form={form} layout="vertical">
                        <div className="autoGrid">
                            <Form.Item
                                name="user"
                                label="Seleccione un usuario"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Por favor, seleccione un usuario",
                                    },
                                ]}
                            >
                                <Select
                                    placeholder="Seleccione un usuario"
                                    showSearch
                                    style={{ width: "100%" }}
                                    allowClear
                                    loading={loadingUsers}
                                    optionFilterProp="children"
                                    filterOption={(input, option: any) =>
                                        option.children
                                            .toLowerCase()
                                            .includes(input.toLowerCase())
                                    }
                                    onChange={(value) => {
                                        setListUserSelected(value);
                                    }}
                                >
                                    {users.map((i) => (
                                        <Select.Option
                                            key={i.id}
                                            value={i.id}
                                            data={i}
                                        >{`${i.firstName} ${i.lastName} ${i.middleName} - ${i.dni}`}</Select.Option>
                                    ))}
                                </Select>

                                {/* {userSelected && (
                                    <div>
                                        <div
                                            style={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                gap: "1.5rem",
                                            }}
                                        >
                                            <UserInfo
                                                user={userSelected}
                                                setChanges={setChangesUsers}
                                                setUserVSelected={
                                                    setUserVSelected
                                                }
                                            />
                                        </div>
                                    </div>
                                )} */}
                            </Form.Item>

                            <Form.Item
                                name="standardList"
                                label="Seleccione un estándar"
                                rules={[
                                    {
                                        required: true,
                                        message:
                                            "Por favor, seleccione un estándar",
                                    },
                                ]}
                            >
                                <Select
                                    placeholder="Seleccione un estándar"
                                    showSearch
                                    style={{ width: "100%" }}
                                    allowClear
                                    loading={loadingStandardList}
                                    optionFilterProp="children"
                                    filterOption={(input, option: any) =>
                                        option.children
                                            .toLowerCase()
                                            .includes(input.toLowerCase())
                                    }
                                >
                                    {standardLists.map((i) => (
                                        <Select.Option
                                            key={i.id}
                                            value={i.id}
                                            data={i}
                                        >
                                            {i.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            {/* Fecha de inicio y fin de elaboración */}
                            <Form.Item
                                name="start_elaboration"
                                label="Fecha de inicio de elaboración"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    onChange={(value) => {
                                        if (value) {
                                            setStartElaboration(
                                                dayjs(value).format(
                                                    "YYYY-MM-DD HH:mm:ss"
                                                )
                                            );
                                        }
                                    }}
                                />
                            </Form.Item>
                            <Form.Item
                                name="end_elaboration"
                                label="Fecha de fin de elaboración"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    onChange={(value) => {
                                        if (value) {
                                            setEndElaboration(
                                                dayjs(value).format(
                                                    "YYYY-MM-DD HH:mm:ss"
                                                )
                                            );
                                        }
                                    }}
                                />
                            </Form.Item>

                            {/* Fecha de inicio y fin de revisión */}
                            <Form.Item
                                name="start_revision"
                                label="Fecha de inicio de revisión"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    onChange={(value) => {
                                        if (value) {
                                            setStartRevision(
                                                dayjs(value).format(
                                                    "YYYY-MM-DD HH:mm:ss"
                                                )
                                            );
                                        }
                                    }}
                                />
                            </Form.Item>
                            <Form.Item
                                name="end_revision"
                                label="Fecha de fin de revisión"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    onChange={(value) => {
                                        if (value) {
                                            setEndRevision(
                                                dayjs(value).format(
                                                    "YYYY-MM-DD HH:mm:ss"
                                                )
                                            );
                                        }
                                    }}
                                />
                            </Form.Item>

                            {/* Fecha de inicio y fin de aprobación */}
                            <Form.Item
                                name="start_approval"
                                label="Fecha de inicio de aprobación"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    onChange={(value) => {
                                        if (value) {
                                            setStartApproval(
                                                dayjs(value).format(
                                                    "YYYY-MM-DD HH:mm:ss"
                                                )
                                            );
                                        }
                                    }}
                                />
                            </Form.Item>
                            <Form.Item
                                name="end_approval"
                                label="Fecha de fin de aprobación"
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    onChange={(value) => {
                                        if (value) {
                                            setEndApproval(
                                                dayjs(value).format(
                                                    "YYYY-MM-DD HH:mm:ss"
                                                )
                                            );
                                        }
                                    }}
                                />
                            </Form.Item>

                            {/* Fecha límite
            <Form.Item
              name="end_datetime"
              label="Fecha límite"
              rules={[
                {
                  required: true,
                  message: "Por favor, seleccione una fecha límite",
                },
              ]}
            >
              <DatePicker
                style={{ width: "100%" }}
                onChange={(value) => {
                  if (value) {
                    setEndDate(`${dayjs(value).format("YYYY-MM-DD")}`);
                  }
                }}
              />
            </Form.Item> */}
                        </div>
                    </Form>
                </Space>
            </Modal>
            <div>
                <Button
                    icon={<PlusOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                    size={size}
                >
                    {name}
                </Button>
            </div>
        </div>
    );
};
