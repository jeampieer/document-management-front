import {
    LogoutOutlined,
    SolutionOutlined,
    SwapRightOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { Button, Drawer } from "antd";
import Image from "next/image";
import { Dispatch, SetStateAction, useContext } from "react";

import styles from "./UserDrawer.module.css";
import photo from "../../../../public/images/user.png";
import { IUser } from "../../../interfaces/users";
import { useRouter } from "next/router";
import { AuthContext } from "@/context/auth";
import Link from "next/link";
import { URL_MEDIA } from "@/helpers/variables/urls";
import { renderRoles } from "@/helpers/users";

type UserDrawerProps = {
    openDrawer: boolean;
    setOpenDrawer: Dispatch<SetStateAction<boolean>>;
};

export const UserDrawer = ({ openDrawer, setOpenDrawer }: UserDrawerProps) => {
    const { user, logout } = useContext(AuthContext);
    const router = useRouter();

    const onLogout = () => {
        setOpenDrawer(false);
        logout();
        router.replace("/login");
    };

    return (
        <Drawer
            placement="right"
            open={openDrawer}
            closable={false}
            styles={{ header: { display: "none" } }}
            onClose={() => setOpenDrawer(false)}
            width={300}
        >
            <div className={styles.drawerContainer}>
                <div className={styles.drawerHeader}>
                    <Button type="primary" onClick={() => setOpenDrawer(false)}>
                        <SwapRightOutlined />
                    </Button>
                </div>
                <div className={styles.drawerBody}>
                    <div className={styles.info}>
                        <div className={styles.image}>
                            <Image
                                src={
                                    user?.avatar
                                        ? `${URL_MEDIA}${user?.avatar}`
                                        : photo
                                }
                                priority
                                width={240}
                                height={240}
                                style={{ borderRadius: "50%" }}
                                alt=""
                            />
                        </div>
                        <span className={styles.name}>
                            {`${user?.firstName} ${user?.lastName}  ${user?.middleName}`}
                        </span>
                        {/* <span className = {styles.position}>
                            { user?.companyModel?.name}
                        </span>
                        <span className = {styles.area}>
                            { user?.serviceModel?.name }
                        </span>
                         */}
                        <span>{user?.role && renderRoles[user?.role]}</span>
                    </div>
                    <div className={styles.menu}>
                        <Button size="large" icon={<UserOutlined />}>
                            <Link href={`/users/edit/${user?.id}`}>
                                Ver perfil
                            </Link>
                        </Button>
                        <Button
                            size="large"
                            icon={<LogoutOutlined />}
                            onClick={onLogout}
                        >
                            <Link href={"/login"}>Cerrar sesión</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </Drawer>
    );
};
