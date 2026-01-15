import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { ITeam, IUser } from "@/interfaces/users";
import {
    CheckOutlined,
    CloseOutlined,
    MinusOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { Button, Input, Select, Space, Table, Typography, message } from "antd";
import { ColumnsType } from "antd/es/table";
import React, { useEffect, useState } from "react";

interface Props {
    users: IUser[];
    loading: boolean;
    team?: ITeam;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    setFilters: React.Dispatch<React.SetStateAction<{}>>;
    count: number;
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
}

export const UsersOfSelectedTeamTable = ({
    users,
    loading,
    team,
    setChanges,
    count,
    page,
    setPage,
    setFilters,
}: Props) => {
    const { Title } = Typography;
    const [loadingButton, setLoadingButton] = useState(false);

    const { dessasignUserTeam } = useAxiosUsers();

    const onDessasign = async (userId: number) => {
        if (!team?.id) return;
        setLoadingButton(true);
        const { status } = await dessasignUserTeam(userId, { team: null });
        if (status) setLoadingButton(false);
        if (status === 200) {
            setChanges((prev) => !prev);
            message.success("Usuario desasignado del equipo");
        }
    };

    const onChangeDNI = (v: string) => {
        if (!team) return;
        setFilters({
            filter: {
                team: team.id,
                state: true,
                dni__icontains: v,
            },
        });
    };

    const columns: ColumnsType<IUser> = [
        {
            key: "dni",
            dataIndex: "dni",
            title: "DNI",
            render(value, record, index) {
                return <div>{`${record?.dni}`}</div>;
            },
        },
        {
            key: "user",
            dataIndex: "user",
            title: "Usuario",
            render(value, record, index) {
                return (
                    <div>
                        {`${record?.firstName} ${record?.lastName} ${record?.middleName}`}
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
            title: "Desasignar",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        <Space>
                            <Button
                                icon={<MinusOutlined />}
                                danger
                                type="primary"
                                size="small"
                                loading={loadingButton}
                                onClick={() => onDessasign(record.id)}
                            ></Button>
                        </Space>
                    </div>
                );
            },
        },
    ];

    return (
        <div style={{ overflow: "auto" }}>
            <Title level={5}>
                {users.length} usuarios en el equipo seleccionado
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
                onChange={({ current = 1 }) => {
                    setPage(current);
                }}
            />
        </div>
    );
};
