import { Card, Checkbox, Form, FormInstance, Radio, Select } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styles from "./styles.module.css";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { useAxiosUsers } from "@/hooks/users";
import { AuthContext } from "@/context/auth";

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
    standardId: number;
    userRevisionId?: number;
}

export const UserManagerForm = ({
    form,
    standardId,
    userRevisionId,
}: Props) => {
    const { width } = useWindowSize();

    const { user } = useContext(AuthContext);

    const {
        users,
        getFiltered: getFilteredUser,
        loading: loadingUsers,
    } = useAxiosUsers();

    useEffect(() => {
        getFilteredUser({ filter: { state: true, team: 3 } });
    }, [standardId]);

    return (
        <Card
            hoverable
            title={<TitleCard title="Lista de aprobadores Empresa" />}
            className={styles.container}
            size={width < 768 ? "small" : "default"}
        >
            <Form name="EditStandard" layout="vertical" form={form}>
                <div className={styles.body}>
                    <div className={styles.emailManagers}>
                        <Form.Item
                            name="username"
                            label="Lista"
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <Select
                                placeholder="Seleccione un gerente"
                                showSearch
                                allowClear
                                loading={loadingUsers}
                                optionFilterProp="children"
                                filterOption={(input, option: any) =>
                                    option.children
                                        .toLowerCase()
                                        .includes(input.toLowerCase())
                                }
                                className={styles.select}
                                disabled={userRevisionId !== user?.id}
                            >
                                {users.map((user) => (
                                    <Select.Option
                                        key={user.id}
                                        value={user.id}
                                    >
                                        {user.firstName} {user.lastName}{" "}
                                        {user.middleName}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </div>
                </div>
            </Form>
        </Card>
    );
};
