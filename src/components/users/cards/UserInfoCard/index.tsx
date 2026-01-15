import { Button, Card, Form, FormInstance, Skeleton } from "antd";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { CaretRightOutlined, EditOutlined } from "@ant-design/icons";
import Image from "next/image";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import dayjs from "dayjs";
import { EditUserCardModal } from "../../modals/EditUserCardModal";
import { URL_MEDIA } from "@/helpers/variables/urls";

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

const ItemList = ({
    label,
    value,
    style,
}: {
    label: string;
    value: string | number;
    style?: React.CSSProperties;
}) => {
    return (
        <div>
            <div
                style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                }}
            >
                <div style={{ display: "flex" }}>
                    <div>
                        <CaretRightOutlined
                            style={{ color: "var(--gray-color)" }}
                        />
                    </div>
                    <div style={{ color: "var(--gray-color)" }}>
                        <span>{label}:</span>
                    </div>
                </div>
                <div style={style}>
                    <span>{value}</span>
                </div>
            </div>
        </div>
    );
};

interface Props {
    userId: number | string;
    form: FormInstance<any>;
    readOnly?: boolean;
}

// interface User {
//     firstName: string;
//     lastName: string;
//     middleName: string;
//     dni?: string;
//     companyModel?: { name: string };
//     areaModel?: { name: string };
//     bornDate?: string;
//     avatar?: string;
// }

export const UserInfoCard = ({ userId, form, readOnly = false }: Props) => {
    const { width } = useWindowSize();
    const [changes, setChanges] = useState(false);
    const {
        users,
        getFiltered: getUsers,
        loading: loadingUsers,
    } = useAxiosUsers();

    useEffect(() => {
        getUsers({ filter: { pk: userId } }, 1);
    }, [userId, changes]);

    useEffect(() => {
        form.setFieldValue("user", userId);
        if (users.length === 0) return;
        form.setFieldValue("area", users[0].area);
        form.setFieldValue("avatar", users[0].avatar);
    }, [users]);

    return (
        <div className={styles.container}>
            <Card
                hoverable
                title={<TitleCard title="Datos del colaborador" />}
                size={width < 768 ? "small" : "default"}
            >
                {!loadingUsers && users.length > 0 ? (
                    <div className={styles.body}>
                        <div className={styles.leftBody}>
                            <div className={styles.labelNameContainer}>
                                <span
                                    className={styles.labelName}
                                >{`${users[0].firstName} ${users[0].lastName} ${users[0].middleName}`}</span>
                            </div>
                            <div>
                                <ItemList
                                    label="DNI"
                                    value={users[0].dni || "-"}
                                />
                        
                                <ItemList
                                    label="Área"
                                    value={users[0].areaModel?.name || "-"}
                                />
                                {(() => {
                                    const age = users[0].bornDate
                                        ? dayjs().diff(
                                              dayjs(
                                                  users[0].bornDate,
                                                  "YYYY-MM-DD"
                                              ),
                                              "year"
                                          )
                                        : null;
                                    const ageInRange =
                                        age !== null && age >= 21 && age <= 60;
                                    return (
                                        <ItemList
                                            label="Edad"
                                            value={` ${
                                                age !== null ? age : "--"
                                            } `}
                                            style={{
                                                color: ageInRange
                                                    ? "green"
                                                    : "red",
                                            }}
                                        />
                                    );
                                })()}
                            </div>
                            <Form.Item
                                name="company"
                                rules={[
                                    {
                                        required: true,
                                        message: "Empresa es requerido",
                                    },
                                ]}
                                hidden
                            ></Form.Item>
                            <Form.Item
                                name="area"
                                rules={[
                                    {
                                        required: true,
                                        message: "Área es requerida",
                                    },
                                ]}
                                hidden
                            ></Form.Item>
                            <Form.Item
                                name="user"
                                rules={[
                                    {
                                        required: true,
                                        message: "Usuario es requerido",
                                    },
                                ]}
                                hidden
                            ></Form.Item>
                            <Form.Item
                                name="avatar"
                                rules={[
                                    {
                                        required: true,
                                        message: "Foto de usuario es requerido",
                                    },
                                ]}
                            ></Form.Item>
                        </div>
                        <div className={styles.rightBody}>
                            <div className={styles.imgContainer}>
                                <Image
                                    src={
                                        users[0].avatar
                                            ? `${URL_MEDIA}${users[0].avatar}`
                                            : "/images/user.png"
                                    }
                                    alt="profile"
                                    width={144}
                                    height={144}
                                    className={styles.img}
                                />
                            </div>
                            <div className={styles.btnContainer}>
                                {readOnly ? (
                                    <Button
                                        icon={width < 768 && <EditOutlined />}
                                        type="primary"
                                        onClick={() => {}}
                                    >
                                        {width > 768 && "Editar Perfil"}
                                    </Button>
                                ) : (
                                    <EditUserCardModal
                                        record={users[0]}
                                        setChanges={setChanges}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    <Skeleton active />
                )}
            </Card>
        </div>
    );
};
