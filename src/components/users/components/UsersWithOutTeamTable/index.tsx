import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { ITeam, IUser } from "@/interfaces/users";
import {
    CheckOutlined,
    CloseOutlined,
    PlusOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import {
    Button,
    Input,
    InputRef,
    Space,
    Table,
    Typography,
    message,
} from "antd";
import type { ColumnType, ColumnsType } from "antd/es/table";
import { useColumnSearchProps } from "@/utils/tables/search";
import React, { useEffect, useRef, useState } from "react";

interface Props {
    team?: ITeam;
    changes: boolean;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const UsersWithOutTeamTable = ({ team, changes, setChanges }: Props) => {
    const { Title } = Typography;

    const { users, getFiltered, loading, count, edit } = useAxiosUsers();
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState({});

    const [loadingButton, setLoadingButton] = useState(false);

    const onAssign = async (userId: number) => {
        if (!team?.id) return;
        setLoadingButton(true);
        const { status } = await edit(userId, { team: team.id });
        if (status) setLoadingButton(false);
        if (status === 200) {
            setChanges((prev) => !prev);
            message.success("Usuario asignado al equipo");
        }
    };

    const onChangeDNI = (v: string) => {
        if (!team) return;
        setFilters({
            filter: {
                state: true,
                dni__icontains: v,
            },
            exclude: {
                team: team.id,
            },
        });
    };

    const columns: ColumnsType<IUser> = [
        {
            key: "n",
            dataIndex: "n",
            title: "N•",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
        {
            key: "dni",
            dataIndex: "dni",
            title: "DNI",
            //@ts-ignore
            ...useColumnSearchProps<IUser>(
                "dni",
                (record, searchText) => record.dni || "",
                (text) => <div>{text}</div>
            ),
            render(value, record, index) {
                return <div>{`${record.dni}`}</div>;
            },
        },
        {
            key: "firstName",
            dataIndex: "firstName",
            title: "Usuario",
            //@ts-ignore
            ...useColumnSearchProps<IUser>(
                "firstName",
                (record, searchText) => record.firstName || "",
                (text) => <div>{text}</div>
            ),
            render(value, record, index) {
                return (
                    <div>
                        {`${record.firstName} ${record.lastName} ${record.middleName}`}
                    </div>
                );
            },
        },
        {
            key: "state",
            dataIndex: "state",
            title: "Activo",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        {value ? (
                            <CheckOutlined
                                style={{ color: "var(--green-color)" }}
                            />
                        ) : (
                            <CloseOutlined
                                style={{ color: "var(--red-color)" }}
                            />
                        )}
                    </div>
                );
            },
        },
        {
            key: "options",
            dataIndex: "options",
            title: "Asginar",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        <Space>
                            <Button
                                icon={<PlusOutlined />}
                                type="primary"
                                size="small"
                                loading={loadingButton}
                                onClick={() => onAssign(record.id)}
                            >
                                Asignar al equipo
                            </Button>
                        </Space>
                    </div>
                );
            },
        },
    ];

    useEffect(() => {
        if (!team) return;
        getFiltered(filters);
    }, [filters, changes]);

    useEffect(() => {
        if (!team) return;
        setFilters({
            filter: {
                state: true,
            },
            exclude: {
                team: team.id,
            },
        });
    }, [team]);

    return (
        <div style={{ overflow: "auto" }}>
            <Title level={5} style={{ color: "var(--red-color)" }}>
                {users.length} usuarios que no están el equipo seleccionado
            </Title>
            <div>
                <Input
                    onChange={(e) => onChangeDNI(e.target.value)}
                    prefix={<SearchOutlined />}
                    placeholder="Buscar por DNI"
                    allowClear
                />
            </div>
            <Table
                dataSource={users}
                columns={columns}
                loading={loading}
                size="small"
                pagination={false}
                scroll={{ x: true }}
            />
        </div>
    );
};
