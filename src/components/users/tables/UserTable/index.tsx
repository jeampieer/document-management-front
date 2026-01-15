import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { IUser } from "@/interfaces/users";
import {
  EditFilled,
  EditOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import { Button, Popconfirm, Space, Switch, Table, message } from "antd";
import { ColumnsType } from "antd/es/table";
import React, { useState } from "react";
import Image from "next/image";
import { URL_MEDIA } from "@/helpers/variables/urls";
import avatarUser from "../../../../../public/images/user.png";
import { EditUserModal } from "../../modals/EditUserModal";
import { renderRoles } from "@/helpers/users";
import Link from "next/link";

interface Props {
	users: IUser[];
	loading: boolean;
	page: number;
	setChanges: React.Dispatch<React.SetStateAction<boolean>>;
	count: number;
	setPage: React.Dispatch<React.SetStateAction<number>>;
}

export const UserTable = ({
	count,
	loading,
	page,
	users,
	setChanges,
	setPage,
}: Props) => {
	const { width } = useWindowSize();

	const [confirmLoading, setConfirmLoading] = useState(false);

	const { edit } = useAxiosUsers();

	const onEditActivation = async (record: IUser) => {
		setConfirmLoading(true);
		const body = {
			state: !record.state,
		};
		if (!record.id) return;
		const { status } = await edit(record.id, body);
		if (status) setConfirmLoading(false);
		if (status === 200) {
			setChanges((prev) => !prev);
			message.success("Usuario actualizado");
		}
	};

	const columns: ColumnsType<IUser> = [
		/* {   key: "username",
            dataIndex: "username",
            title: "Username",
            render(value, record, index) {
                return (
                    <div>
                        { value }
                    </div>
                )
            }
        }, */
    {
      key: "fullname",
      dataIndex: "fullname",
      title: "Usuario",
      render(value, record, index) {
        return (
          <Space>
            <div>
              <Image
                src={
                  record.avatar ? `${URL_MEDIA}${record.avatar}` : avatarUser
                }
                alt={record.avatar ? `${record.firstName}` : "user"}
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
                width={40}
                height={40}
              />
            </div>
            <div>
              <div>{`${record.firstName} ${record.lastName} ${record.middleName}`}</div>
              <div>{record.dni}</div>
            </div>
          </Space>
        );
      },
    },
    {
      key: "area",
      dataIndex: "area",
      title: "Área",
      render(value, record, index) {
        return <div>{record.areaModel?.name}</div>;
      },
    },
    {
      key: "email",
      dataIndex: "email",
      title: "Email",
      render(value, record, index) {
        return <div>{value}</div>;
      },
    },
    {
      key: "role",
      dataIndex: "role",
      title: "Rol",
      render(value, record, index) {
        return <div>{renderRoles[value]}</div>;
      },
    },
    {
      key: "state",
      title: "Activo",
      dataIndex: "state",
      width: "2rem",
      render(value, record) {
        return (
          <div>
            <Popconfirm
              title="¿Seguro de cambiar el estado?"
              onConfirm={() => onEditActivation(record)}
              icon={<QuestionCircleOutlined style={{ color: "red" }} />}
              okButtonProps={{
                loading: confirmLoading,
              }}
            >
              <Switch
                size={width < 678 ? "small" : "default"}
                checked={value}
              />
            </Popconfirm>
          </div>
        );
      },
    },
    {
      key: "options",
      title: "Opciones",
      dataIndex: "options",
      align: "center",
      render(value, record, index) {
        return (
          <Space>
            <Link href={`/users/edit/${record.id}`}>
              <Button type="primary" icon={<EditOutlined />} />
            </Link>
            {/* <EditUserModal setChanges={setChanges} record={record} /> */}
          </Space>
        );
      },
    },
  ];

	return (
		<div style={{ overflow: "auto" }}>
			<Table
				dataSource={users}
				columns={columns}
				loading={loading}
				size={width < 678 ? "small" : "middle"}
				pagination={{
					defaultPageSize: 10,
					total: count,
					showSizeChanger: false,
					current: page,
				}}
				scroll={{ x: true }}
				onChange={({ current = 1 }) => {
					setPage(current);
				}}
			/>
		</div>
	);
};
