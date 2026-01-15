import { Header } from "antd/lib/layout/layout";
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import useWindowSize from "../../../hooks/utils/useWindowSize";
import { Avatar, Space, Tooltip } from "antd";

import styles from "./Header.module.css";
import userPhoto from "../../../../public/images/user.png";
import { AuthContext } from "@/context/auth";
import { UserDrawer } from "../UserDrawer";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { URL_MEDIA } from "@/helpers/variables/urls";
import { renderRoles } from "@/helpers/users";

const userSettingsTitle = "Opciones del usuario";

interface Props {
    withImage?: boolean;
    transparent?: boolean;
}

export const HeaderLayout = ({
    withImage = true,
    transparent = false,
}: Props) => {
    const { width } = useWindowSize();
    const { user } = useContext(AuthContext);
    const [openDrawer, setOpenDrawer] = useState(false);

    const onOpenDrawer = () => {
        setOpenDrawer(true);
    };

    return (
        <Header
            className={styles.headerContainer}
            style={{
                backgroundColor: transparent
                    ? "transparent"
                    : "var(--main-color)",
            }}
        >
            {/* {
                withImage && (
                    <div className={styles.headerLeft}>
                        { width > 528 ? (
                            <Image src={whitelogo} height={40} width={230} alt="emp"/>
                        ) : (
                            <Image src={whitelogo} height={40} width={50} alt="emp"/>
                        )}
                    </div>
                )
            } */}
            <div className={styles.headerRight}>
                <div className={styles.containerUserSettings}>
                    <Tooltip title={userSettingsTitle}>
                        <Space
                            size={16}
                            className={styles.spaceUserSettings}
                            onClick={onOpenDrawer}
                        >
                            <Avatar
                                size="large"
                                src={
                                    <Image
                                        priority
                                        src={
                                            user?.avatar
                                                ? `${URL_MEDIA}${user?.avatar}`
                                                : userPhoto
                                        }
                                        height={40}
                                        width={40}
                                        alt=""
                                    />
                                }
                            />
                            {width > 678 && (
                                <div className={styles.username}>
                                    <span>
                                        {`${user?.firstName} ${user?.lastName} ${user?.middleName}`}
                                    </span>
                                    <span className={styles.roleOrTeam}>
                                        {user?.team
                                            ? user?.teamModel?.name
                                            : user?.role
                                            ? renderRoles[user.role]
                                            : "Sin rol"}
                                    </span>
                                </div>
                            )}
                        </Space>
                    </Tooltip>
                    <UserDrawer
                        openDrawer={openDrawer}
                        setOpenDrawer={setOpenDrawer}
                    />
                </div>
            </div>
        </Header>
    );
};
