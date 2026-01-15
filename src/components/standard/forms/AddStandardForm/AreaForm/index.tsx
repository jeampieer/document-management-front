import { Card, Form, FormInstance, Radio, Select, Typography } from "antd";
import React, { useEffect } from "react";
import styles from "./styles.module.css";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";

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
}

export const AreaForm = ({ form }: Props) => {
    const { width } = useWindowSize();

    const { areas, getFiltered, loading } = useAxiosAreas();

    useEffect(() => {
        getFiltered({ filter: { state: true } });
    }, []);

    return (
        <Card
            hoverable
            title={<TitleCard title="Área" />}
            className={styles.container}
            size={width < 768 ? "small" : "default"}
        >
            <div className="autoGrid">
                <Form.Item
                    name="area"
                    label="Área"
                    rules={[
                        {
                            required: false,
                            message: "Este campo es requerido",
                        },
                    ]}
                >
                    <Select
                        placeholder="Seleccione una area"
                        showSearch
                        allowClear
                        loading={loading}
                        optionFilterProp="children"
                        filterOption={(input, option: any) =>
                            option.children
                                .toLowerCase()
                                .includes(input.toLowerCase())
                        }
                    >
                        {areas.map((a) => (
                            <Select.Option key={a.id} value={a.id}>
                                {a.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
            </div>
        </Card>
    );
};
