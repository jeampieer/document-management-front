import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { IUser } from "@/interfaces/users";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import {
    Button,
    DatePicker,
    Form,
    Input,
    Modal,
    Select,
    Space,
    Upload,
    UploadFile,
} from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import React, { useContext, useEffect, useState } from "react";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import Link from "next/link";
import { UserInfo } from "@/components/users/components/UserInfo";
import { StandardTable } from "../../tables/StandardTable";
import { AuthContext } from "@/context/auth";
import { listStandard } from "@/helpers/variables/standard";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    size?: SizeType;
    name?: string;
}

export const AddStandardModal = ({
    setChanges,
    size = "middle",
    name = "Agregar",
}: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const { user: userContext } = useContext(AuthContext);

    const [userVSelected, setUserVSelected] = useState(false);

    const { create, getFiltered: getStandard } = useAxiosStandards();

    const {
        users,
        getFiltered: getFilteredUsers,
        loading: loadingUsers,
    } = useAxiosUsers();

    const [changesUsers, setChangesUsers] = useState(false);
    const [userSelected, setUserSelected] = useState<IUser>();

    const [filters, setFilters] = useState<{}>({
        // filter: { role: "DRIVER", company: userContext?.company, state: true },
    });

    const [page, setPage] = useState(1);

    const [changesStandards, setChangesStandards] = useState(false);

    const {
        standards,
        getFiltered,
        loading: loadingStandards,
        count,
    } = useAxiosStandards();

    const closeModal = () => {
        setOpen(false);
    };

    // useEffect(() => {
    //   if (
    //     (userContext?.role === "ADMIN" ||
    //       userContext?.role === "CORDINADOR") &&
    //     filters
    //   ) {
    //     getFilteredUsers(filters);
    //   }
    // }, [filters]);

    useEffect(() => {
        if (!!!userSelected) return;
        getFiltered(
            {
                filter: {
                    user: userSelected?.id,
                    state: true,
                },
            },
            page
        );
    }, [page, changesStandards, userSelected]);

    const handleSave = () => {
        form.validateFields()
            .then((values) => {
                // Aquí puedes manejar el guardado de los datos, incluyendo el documento
                console.log(values);
                setLoading(true);
                // Simular la acción de guardado y luego cerrar el modal
                setTimeout(() => {
                    setLoading(false);
                    closeModal();
                }, 1000);
            })
            .catch((info) => {
                console.log("Validación fallida:", info);
            });
    };

    return (
        <div>
            <Modal
                title="Agregar nuevo ESTÁNDAR"
                open={open}
                onCancel={closeModal}
                onOk={handleSave}
                confirmLoading={loading}
                width={"64rem"}
                maskClosable={false}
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
                    {/* Selección de usuario */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.5rem",
                        }}
                    >
                        <div>
                            <span style={{ fontWeight: 600 }}>
                                Selecciona un usuario encargado
                            </span>
                        </div>
                        <Select
                            placeholder="Seleccione un usuario prueba"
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
                            onChange={(value, option) => {
                                if (option?.data) {
                                    setUserSelected(option.data);
                                } else {
                                    setUserSelected(undefined);
                                }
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
                    </div>

                    {userSelected && (
                        <div>
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "1.5rem",
                                }}
                            >
                                {/* {userVSelected === true && (
                  <p
                    style={{
                      color: "red",
                      fontWeight: "bold",
                    }}
                  >
                    Usuario ya registra ESTÁNDAR
                  </p>
                )} */}

                                <UserInfo
                                    user={userSelected}
                                    setChanges={setChangesUsers}
                                    setUserVSelected={setUserVSelected}
                                />
                            </div>
                        </div>
                    )}

                    {/* {userSelected && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <div>
                <span style={{ fontWeight: 600 }}>
                  {"Lista de ESTANDARES del usuario seleccionado"}
                </span>
              </div>
              <div>
                <StandardTable
                  count={count}
                  loading={loadingStandards}
                  page={page}
                  size="small"
                  standards={standards}
                  setChanges={setChangesStandards}
                  setPage={setPage}
                />
              </div>
            </div>
          )} */}

                    {/* Desplegable de estándares */}
                    <Form form={form} layout="vertical">
                        <Form.Item
                            name="standard"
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
                                style={{ width: "100%" }}
                            >
                                {listStandard.map((standard) => (
                                    <Select.Option
                                        key={standard.id}
                                        value={standard.id}
                                    >
                                        {standard.name}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        {/* Encargado del proceso */}
                        {/* <Form.Item
                            name="assignedTo"
                            label="Encargado del proceso"
                            rules={[{ required: true, message: 'Por favor, asigne un encargado' }]}
                        >
                            <Input placeholder="Nombre del encargado" />
                        </Form.Item> */}

                        {/* Fecha límite */}
                        <Form.Item
                            name="deadline"
                            label="Fecha límite"
                            rules={[
                                {
                                    required: true,
                                    message:
                                        "Por favor, seleccione una fecha límite",
                                },
                            ]}
                        >
                            <DatePicker style={{ width: "100%" }} />
                        </Form.Item>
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
