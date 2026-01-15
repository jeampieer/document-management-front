import {
    Button,
    DatePicker,
    Form,
    Input,
    InputNumber,
    message,
    Select,
} from "antd";
import React, { use, useContext, useEffect, useState } from "react";
import styles from "../styles.module.css";
import { IUser, IUserDB } from "@/interfaces/users";
import { UserFormatter } from "@/utils/formatters/users";
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";
import { AuthContext } from "@/context/auth";
import dayjs from "dayjs";
import moment from "moment";
import { dateFormat } from "@/helpers/variables";
import { useAxiosTeams } from "@/hooks/users/useAxiosTeams";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";

interface PersonalInfoTabProps {
    user: IUser;
    edit: (
        id: number,
        body: Partial<IUserDB> | FormData
    ) => Promise<
        | { status: number; editedUser: IUser; fieldsErrors?: undefined }
        | {
              status: any;
              fieldsErrors: { name: string; errors: any[] }[];
              editedUser?: undefined;
          }
    >;
}

export const PersonalInfoTab = ({ user, edit }: PersonalInfoTabProps) => {
    const { user: userContext } = useContext(AuthContext);

    const { Option } = Select;
    const [form] = Form.useForm();
    const [changes, setChanges] = useState(false);
    const [loadingButton, setLoadingButton] = useState(false);


    const { areas, getFiltered: getFilteredAreas } = useAxiosAreas();
    const { teams, getFiltered: getFilteredTeams } = useAxiosTeams();
    const { getFiltered: getUsers } = useAxiosUsers();

    const onFinish = async (values: IUser) => {
        if (!user.id) return;
        if (user.role === "STAFF") {
            const { users } = await getUsers({
                filter: { role: "STAFF" },
            });
            if (users?.length && users?.length >= 2) {
                message.error(
                    "Ya existen 2 usuarios con rol contratista en esta empresa "
                );
                setLoadingButton(false);
                return;
            } else {
                setLoadingButton(true);
                const data = UserFormatter.toDB({
                    ...values,
                    bornDate: `${dayjs(values.bornDate).format("YYYY-MM-DD")}`,
                });

                const { status } = await edit(user.id, data);
                if (status) setLoadingButton(false);
                if (status === 200)
                    message.success("Datos actualizados correctamente.");
                setChanges(false);
                return;
            }
        }
        setLoadingButton(true);
        const data = UserFormatter.toDB({
            ...values,
            bornDate: `${dayjs(values.bornDate).format("YYYY-MM-DD")}`,
        });

        const { status } = await edit(user.id, data);
        if (status) setLoadingButton(false);
        if (status === 200)
            message.success("Datos actualizados correctamente.");
        setChanges(false);
    };

    useEffect(() => {
        getFilteredAreas({ filter: { state: true } });
        getFilteredTeams({ filter: { state: true } });
    }, [user]);

    return (
        <div className={styles.tabContainer}>
            <Form
                layout="vertical"
                form={form}
                onFinish={onFinish}
                initialValues={{
                    ...user,
                    bornDate:
                        user.bornDate && dayjs(user.bornDate, "YYYY-MM-DD"),
                }}
            >
                <div className={styles.grid}>
                    <Form.Item
                        name="dni"
                        label="Documento"
                        rules={[
                            {
                                required: true,
                                message: "Documento es requerido",
                            },
                        ]}
                    >
                        <Input
                            placeholder="Ingresa el número de documento"
                            onChange={() => setChanges(true)}
                        />
                    </Form.Item>
                    <Form.Item
                        name="firstName"
                        label="Nombres"
                        rules={[
                            {
                                required: true,
                                message: "Nombres son requeridos",
                            },
                        ]}
                    >
                        <Input
                            placeholder="Ingresa el número de documento"
                            onChange={() => setChanges(true)}
                        />
                    </Form.Item>
                    <Form.Item
                        name="lastName"
                        label="Apellido paterno"
                        rules={[
                            {
                                required: true,
                                message: "Apellido paterno es requerido",
                            },
                        ]}
                    >
                        <Input
                            placeholder="Ingresa el apellido paterno"
                            onChange={() => setChanges(true)}
                        />
                    </Form.Item>
                    <Form.Item
                        name="middleName"
                        label="Apellido materno"
                        rules={[
                            {
                                required: true,
                                message: "Apellido materno es requerido",
                            },
                        ]}
                    >
                        <Input
                            placeholder="Ingresa el apellido materno"
                            onChange={() => setChanges(true)}
                        />
                    </Form.Item>
                    <Form.Item
                        name="email"
                        label="Correo electrónico"
                        rules={[
                            {
                                required: true,
                                message: "Correo electrónico es requerido",
                            },
                            {
                                type: "email",
                                message: "Correo no válido",
                            },
                        ]}
                    >
                        <Input
                            placeholder="Ingresa el correo electrónico"
                            onChange={() => setChanges(true)}
                        />
                    </Form.Item>
                    <Form.Item name="phone" label="Número de celular">
                        <Input
                            placeholder="Ingrese número de celular"
                            onChange={() => setChanges(true)}
                        />
                    </Form.Item>
                    <Form.Item name="position" label="Cargo">
                        <Input
                            placeholder="Ingrese el puesto"
                            maxLength={124}
                            showCount
                        />
                    </Form.Item>
                    <Form.Item
                        name="bornDate"
                        label="Fecha de nacimiento"
                        rules={[
                            {
                                required: true,
                                message: "Este campo es requerido",
                            },
                        ]}
                    >
                        <DatePicker
                            placeholder="Seleccione una fecha"
                            style={{ width: "100%" }}
                            onChange={() => setChanges(true)}
                            format={dateFormat}
                        />
                    </Form.Item>
                    

                    <Form.Item
                        name="area"
                        label="Área"
                        rules={[
                            {
                                required: true,
                                message: "Área es requerida",
                            },
                        ]}
                    >
                        <Select
                            placeholder="Seleccione área"
                            showSearch
                            optionFilterProp="children"
                            filterOption={(input, option: any) =>
                                option.children
                                    .toLowerCase()
                                    .includes(input.toLowerCase())
                            }
                            onChange={() => setChanges(true)}
                        >
                            {areas.map((area) => (
                                <Option value={area.id} key={area.id}>
                                    {area.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </div>
                <div>
                    <Button
                        type="primary"
                        htmlType="submit"
                        disabled={!changes}
                        loading={loadingButton}
                    >
                        Guardar
                    </Button>
                </div>
            </Form>
        </div>
    );
};
