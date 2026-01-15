import { Card, Checkbox, Form, FormInstance, Radio, Select } from "antd";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { useAxiosUsers } from "@/hooks/users";
import { FilterOutlined } from "@ant-design/icons";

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
}

export const UserManagerForm = ({ form, standardId }: Props) => {
    const { width } = useWindowSize();

    const {
        users,
        getFiltered: getFilteredUser,
        loading: loadingUsers,
    } = useAxiosUsers();

    useEffect(() => {
        getFilteredUser({ filter: { state: true, team: 2 } });
    }, [standardId]);

    return (
        <Card
            hoverable
            title={<TitleCard title="Lista de revisores empresa" />}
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
