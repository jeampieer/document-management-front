import {
  EditFilled,
  GoldOutlined,
  MailOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import {
  Badge,
  Button,
  message,
  Popconfirm,
  Skeleton,
  Space,
  Switch,
} from "antd";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { IUser, IUserDB } from "@/interfaces/users";
import { UserFormatter } from "@/utils/formatters/users";
import { EditProfileAvatar } from "../../modals/EditProfileAvatar";
import userPhoto from "../../../../../public/images/user.png";
import { URL_MEDIA } from "@/helpers/variables/urls";

interface CardDataProps {
  icon: React.ReactElement;
  content: string;
}

const CardData = ({ icon, content }: CardDataProps) => {
  return (
    <div>
      <Space>
        {icon}
        {content}
      </Space>
    </div>
  );
};

interface EditUserHeaderProps {
  user: IUser;
  usr?: Partial<IUser>;
  edit: (
    id: number,
    body: Partial<IUserDB> | FormData
  ) => Promise<
    | { status: number; editedUser: IUser; fieldsErrors?: undefined }
    | {
        status: any;
        fieldsErrors: { name: string; errors: any[] }[];
        editedUser?: undefined;
      }
  >;
  getOne: (filters?: {}, page?: number | undefined) => Promise<{ status: any }>;
}

export const EditUserHeader = ({
  user,
  usr,
  edit,
  getOne,
}: EditUserHeaderProps) => {
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [isUserActive, setIsUserActive] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);

  const {
    firstName,
    lastName,
    middleName,
    avatar,
    isActive,
    email,
  } = user;

  const onSwitch = async () => {
    if (!user.id) return;
    setConfirmLoading(true);
    const editUser = user;
    editUser.isActive = !isActive;
    const data = UserFormatter.toDB(editUser);
    const { status } = await edit(user.id, data);
    if (status) setConfirmLoading(false);
    if (status === 200) {
      message.success("Usuario editado correctamente.");
      setIsUserActive(!isActive);
    }
  };

  useEffect(() => {
    if (typeof isActive == "boolean") setIsUserActive(isActive);
  }, [user]);

  return (
    <div className={styles.container}>
      <div className={styles.headerLeft}>
        <Badge
          count={
            <Button
              type="primary"
              shape="circle"
              icon={<EditFilled />}
              onClick={() => setOpenEditProfile(true)}
            />
          }
        >
          <Image
            src={avatar ? `${URL_MEDIA}${avatar}` : userPhoto}
            width={144}
            height={144}
            style={{ overflow: "hidden", objectFit: "cover" }}
            alt=""
          />
          <EditProfileAvatar
            open={openEditProfile}
            setOpen={setOpenEditProfile}
            avatar={avatar}
            edit={edit}
            user={user}
            getOne={getOne}
          />
        </Badge>
      </div>
      <div className={styles.headerRight}>
        <div className={styles.nameContainer}>
          <span className={styles.name}>
            {firstName} {lastName} {middleName}
          </span>
          {usr && usr.role == ("ADMIN" || "COODINADOR" || "STAFF") && (
            <div className={styles.stateContainer}>
              {isUserActive ? (
                <span className={styles.active}>Activo</span>
              ) : (
                <span className={styles.inactive}>Inactivo</span>
              )}
              <Popconfirm
                title="¿Estás seguro de cambiar el estado del usuario?"
                okText="Si"
                cancelText="No"
                onConfirm={onSwitch}
                okButtonProps={{
                  loading: confirmLoading,
                }}
                icon={
                  <QuestionCircleOutlined
                    style={{
                      color: "red",
                    }}
                  />
                }
              >
                <Switch checked={isUserActive} />
              </Popconfirm>
            </div>
          )}
        </div>
        <div className={styles.infoContainer}>
          <CardData icon={<MailOutlined />} content={email ?? ""} />
        </div>
      </div>
    </div>
  );
};

export const EditUserHeaderSkeleton = () => {
  return (
    <div className={styles.container}>
      <div className={styles.headerLeft}>
        <Skeleton.Avatar size={128} active />
      </div>
      <div className={styles.headerRight}>
        <div className={styles.nameContainer}>
          <Skeleton title={{ width: 400 }} paragraph={false} active />
          <div className={styles.stateContainer}>
            <Skeleton.Button active />
          </div>
        </div>
        <div className={styles.infoContainer}>
          <Skeleton title={{ width: 300 }} paragraph={false} active />
          <Skeleton title={{ width: 300 }} paragraph={false} active />
          <Skeleton title={{ width: 300 }} paragraph={false} active />
          <Skeleton title={{ width: 300 }} paragraph={false} active />
        </div>
      </div>
    </div>
  );
};
