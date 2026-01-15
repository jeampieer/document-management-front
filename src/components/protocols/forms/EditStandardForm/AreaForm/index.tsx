import {
    Card,
    DatePicker,
    Form,
    FormInstance,
    Radio,
    Select,
    Typography,
} from "antd";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { useAxiosReasons } from "@/hooks/standard";
import { IStandard } from "@/interfaces/standard";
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
    standard?: IStandard;
}

export const AreaForm = ({ form, standard }: Props) => {
    const { width } = useWindowSize();
    const { areas, getFiltered, loading } = useAxiosAreas();

    useEffect(() => {
        getFiltered({ filter: { state: true } });
    }, []);

    return (
        <Card
            hoverable
            title={<TitleCard title="ÁREA" />}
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
                        disabled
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
