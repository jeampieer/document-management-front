import { AuthContext } from "@/context/auth";
import { dateFormat } from "@/helpers/variables";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";
import { Button, DatePicker, Form, Input, Select, Tag, Typography } from "antd";
import React, { useContext, useEffect } from "react";

interface Props {
    setFilters: React.Dispatch<React.SetStateAction<{}>>;
    loading: boolean;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    count?: number;
}

export const ProtocolFilterEliminated = ({
    loading,
    setFilters,
    setPage,
    count,
}: Props) => {
    const [form] = Form.useForm();
    const { user } = useContext(AuthContext);

    const {
        standards,
        getFiltered: getFilteredStandard,
        loading: loadingStandar,
    } = useAxiosStandards();

    const onFinish = (values: any) => {
        setFilters({
            filter: { state: false, is_protocol: true, id: values.id },
        });
        setPage(1);
    };

    const resetFilter = () => {
        setFilters({ filter: { state: false, is_protocol: true } });
        form.resetFields();
        setPage(1);
    };

    function formatMovement(value: number) {
        let number = value;
        let result = number.toString().padStart(5, "0");
        return `STD-${result}`;
    }

    useEffect(() => {
        getFilteredStandard({ filter: { state: false, is_protocol: true } });
    }, []);

    return (
        <div>
            <Typography.Title level={5}>Filtros</Typography.Title>
            <Form
                name="filterStandard"
                layout="vertical"
                form={form}
                onFinish={onFinish}
            >
                <div className="autoGrid">
                    <Form.Item name="date" label="Fecha">
                        <DatePicker
                            style={{ width: "100%" }}
                            placeholder="Seleccione una fecha"
                            format={dateFormat}
                        />
                    </Form.Item>

                    {/* <Form.Item name="area" label="Área">
                        <Select
                            placeholder="Seleccione una área"
                            showSearch
                            allowClear
                            loading={loadingAreas}
                            optionFilterProp="children"
                            filterOption={(input, option: any) =>
                                option.children
                                    .toLowerCase()
                                    .includes(input.toLowerCase())
                            }
                        >
                            {areas.map((i) => (
                                <Select.Option key={i.id} value={i.id}>
                                    {i.name}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item> */}

                    {/* <Form.Item name="type" label="Tipo de ESTÁNDAR">
                        <Select placeholder="Seleccione un tipo">
                            <Select.Option value="NUEVO">NUEVO</Select.Option>
                            <Select.Option value="REVALIDACION">REVALIDACIÓN</Select.Option>
                        </Select>
                    </Form.Item> */}

                    <Form.Item name="id" label="ID Protocolo">
                        <Select
                            placeholder="Seleccione un ID"
                            showSearch
                            allowClear
                            loading={loadingStandar}
                            optionFilterProp="children"
                            filterOption={(input, option: any) =>
                                option?.children
                                    .toLowerCase()
                                    .includes(input.toLowerCase())
                            }
                        >
                            {standards.map((i) => (
                                <Select.Option key={i.id} value={i.id}>
                                    {formatMovement(i.id)}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    {/* <Form.Item name="process"
                        label="Proceso"
                    >
                        <Select
                            placeholder = "Seleccione un proceso"
                            showSearch
                            allowClear
                            loading = {loadingAreas}
                            optionFilterProp = "children"
                            filterOption = {(input, option:any) => option.children.toLowerCase().includes(input.toLowerCase())}
                        >
                            {listStandardStatus.map(i => (
                                <Select.Option key={i.id} value={i.id}>{i.name}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item> */}
                </div>
                <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                >
                    <div>
                        <span>
                            Hay{" "}
                            <Tag.CheckableTag checked>
                                {loading == true ? "--" : count}
                            </Tag.CheckableTag>
                            registros
                        </span>
                    </div>
                    <div>
                        <Button
                            size="small"
                            onClick={() => resetFilter()}
                            loading={loading}
                        >
                            Borrar filtros
                        </Button>
                        <Button
                            type="primary"
                            size="small"
                            htmlType="submit"
                            loading={loading}
                        >
                            Filtrar
                        </Button>
                    </div>
                </div>
            </Form>
        </div>
    );
};
