import { useAxiosAreas } from '@/hooks/users/useAxiosAreas';
import useWindowSize from '@/hooks/utils/useWindowSize';
import { IArea } from '@/interfaces/users';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Popconfirm, Space, Switch, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import { EditAreaModal } from '../../modals/EditAreaModal';

interface Props {
    areas: IArea[];
    loading: boolean;
    page: number;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    count: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
};

export const AreaTable = ({count, loading, page, areas, setChanges, setPage }: Props) => {
    const { width } = useWindowSize();

    const [confirmLoading, setConfirmLoading] = useState(false);

    const { edit } = useAxiosAreas();

    const onEditActivation = async (record: IArea) => {
        setConfirmLoading( true );
        const body = {
            state: !record.state,
        }
        if ( !record.id ) return;
        const { status } = await edit( record.id, body );
        if ( status ) setConfirmLoading( false );
        if ( status === 200 ) {
            setChanges( prev => !prev );
            message.success("Área actualizada");
        };
    };

    const columns:ColumnsType<IArea> = [
        {   key: "name",
            dataIndex: "name",
            title: "Nombre",
            render(value, record, index) {
                return (
                    <div>
                        { value }
                    </div>
                )
            }
        },
        {   key: 'state',
            title: "Activo",
            dataIndex: 'state',
            width : "2rem",
            render(value, record) {
                return (
                    <div>
                        <Popconfirm
                            title = "¿Seguro de cambiar el estado?"
                            onConfirm = {()=> onEditActivation(record)}
                            icon = { <QuestionCircleOutlined style={{ color: 'red' }} /> }
                            okButtonProps = {{
                                loading: confirmLoading,
                            }}
                        >
                            <Switch size = { width < 678 ? "small" : "default" } checked = {value}/>
                        </Popconfirm>
                    </div>
                )
            }
        },
        {   key: 'options',
            title: "Opciones",
            dataIndex: 'options',
            align: "center",
            render(value, record, index) {
                return (
                    <Space>
                        <EditAreaModal setChanges={setChanges} record={record}/>
                    </Space>
                )
            }
        },
    ];

    return (
        <div style={{ overflow: "auto"}}>
            <Table
                dataSource = {areas}
                columns = {columns}
                loading = {loading}
                size = { width < 678 ? "small" : "middle" }
                pagination = {{
                    defaultPageSize: 10,
                    total: count,
                    showSizeChanger: false,
                    current: page,
                }}
                scroll = {{ x: true }}
                onChange = {({ current = 1 }) => {
                    setPage( current );
                }}
            />
        </div>
    )
};
