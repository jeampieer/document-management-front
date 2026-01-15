import { AuthContext } from "@/context/auth";
import { dateFormat } from "@/helpers/variables";
import { listStandardStatus } from "@/helpers/variables/standard";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";
import standards from "@/pages/standard";
import { SearchOutlined } from "@ant-design/icons";
import { Button, DatePicker, Form, Input, Select, Tag, Typography } from "antd";
import React, { useContext, useEffect } from "react";

interface Props {
    setFilters: React.Dispatch<React.SetStateAction<{}>>;
    loading: boolean;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    count?: number;
    statusTab: string;
}

export const StandardFilter = ({
    loading,
    setFilters,
    setPage,
    count,
    statusTab,
}: Props) => {
    const [form] = Form.useForm();
    const { user } = useContext(AuthContext);

    const {
        standards,
        getFiltered: getFilteredStandard,
        loading: loadingStandar,
    } = useAxiosStandards();

    const onFinish = (values: any) => {
        if (user?.role) {
            const filtersToAdmin = {
                filter: {
                    state: true,
                    status: statusTab,
                    id: values.id,
                    is_protocol: false,
                },
            };
            const filtersToStaff = {
                filter: {
                    state: true,
                    status: statusTab,
                    process__team: user?.team,
                    user: user.team === 1 ? user.id : undefined,
                    id: values.id,
                    is_protocol: false,
                },
            };
            const SwitchFilters: any = {
                ADMIN: filtersToAdmin,
                COORDINADOR: filtersToAdmin,
                STAFF: filtersToStaff,
            };

            setFilters(SwitchFilters[user?.role]);
        }
        setPage(1);
    };

    const resetFilter = () => {
        if (user?.role) {
            const filtersToAdmin = {
                filter: { state: true, status: statusTab, is_protocol: false },
            };
            const filtersToStaff = {
                filter: {
                    state: true,
                    status: statusTab,
                    process__team: user?.team,
                    user: user.team === 1 ? user.id : undefined,
                    is_protocol: false,
                },
            };
            const SwitchFilters: any = {
                ADMIN: filtersToAdmin,
                COORDINADOR: filtersToAdmin,
                STAFF: filtersToStaff,
            };

            setFilters(SwitchFilters[user?.role]);
        }
        form.resetFields();
        setPage(1);
    };

    function formatMovement(value: number) {
        let number = value;
        let result = number.toString().padStart(5, "0");
        return `STD-${result}`;
    }

    useEffect(() => {
        // getFilteredStandard({filter:{state:true}});
        if (user?.role) {
            const filtersToAdmin = {
                filter: { state: true, status: statusTab, is_protocol: false },
            };
            const filtersToStaff = {
                filter: {
                    state: true,
                    status: statusTab,
                    process__team: user?.team,
                    user: user.team === 1 ? user.id : undefined,
                    is_protocol: false,
                },
            };
            const SwitchFilters: any = {
                ADMIN: filtersToAdmin,
                COORDINADOR: filtersToAdmin,
                STAFF: filtersToStaff,
            };

            getFilteredStandard(SwitchFilters[user?.role]);
        }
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

                    <Form.Item name="id" label="ID Estándar">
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
