import { Button, Layout, Menu, Skeleton, Space } from "antd";
import {
    CarOutlined,
    FileProtectOutlined,
    GlobalOutlined,
    HomeOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
} from "@ant-design/icons";
import React, { useContext, useState } from "react";
import styles from "./styles.module.css";
import Link from "next/link";
import Head from "next/head";
import logo from "../../../public/images/logo-empresa-large.png";
import { useRouter } from "next/router";
import { AuthContext } from "@/context/auth";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { HeaderLayout } from "@/components/users/HeaderLayout";
import { appName } from "@/helpers/variables";
import Image from "next/image";

interface Props {
    children: React.ReactNode;
    title?: string;
    selectedKey: string;
    submenu?: string;
}

const itemsWorker = [
    {
        key: "home",
        label: <Link href={"/"}>Inicio</Link>,
        icon: <HomeOutlined />,
    },
    {
        key: "standard",
        label: "Solicitud Estándar",
        icon: <FileProtectOutlined />,
        children: [
            {
                key: "standard",
                label: <Link href={"/standard"}>{"ESTANDARES"}</Link>,
            },
            {
                key: "protocols",
                label: <Link href={"/protocols"}>{"PROTOCOLOS"}</Link>,
            },
        ],
    },
];

const itemsAdmin = [
    {
        key: "home",
        label: <Link href={"/"}>Inicio</Link>,
        icon: <HomeOutlined />,
    },
    {
        key: "management",
        label: "Gestión Estándar",
        icon: <GlobalOutlined />,
        children: [
            {
                key: "users",
                label: <Link href={"/users"}>Usuarios</Link>,
            },
            {
                key: "areas",
                label: <Link href={"/users/areas"}>Áreas</Link>,
            },
            {
                key: "teams",
                label: <Link href={"/users/teams"}>Equipos</Link>,
            },
            {
                key: "documents",
                label: <Link href={"/documents/"}>Documentos</Link>,
            },
            {
                key: "notifications",
                label: (
                    <Link href={"/users/notifications/"}>Notificaciones</Link>
                ),
            },
            {
                key: "assignTeams",
                label: (
                    <Link href={"/users/assign-teams/"}>Asignar equipos</Link>
                ),
            },
        ],
    },

    {
        key: "standard",
        label: "Módulo Estándar",
        icon: <FileProtectOutlined />,
        children: [
            {
                key: "standard",
                label: <Link href={"/standard"}>{"ESTANDARES"}</Link>,
            },
            {
                key: "protocols",
                label: <Link href={"/protocols"}>{"PROTOCOLOS"}</Link>,
            },
        ],
    },
];

const itemsStaff = [
    {
        key: "home",
        label: <Link href={"/"}>Inicio</Link>,
        icon: <HomeOutlined />,
    },
];

export const LeftSliderLayout = ({
    children,
    title,
    selectedKey,
    submenu,
}: Props) => {
    const router = useRouter();
    const { width } = useWindowSize();
    const { Header, Sider, Content } = Layout;
    const [collapsed, setCollapsed] = useState(false);
    const { user } = useContext(AuthContext);

    const switchItems: any = {
        ADMIN: itemsAdmin,
        WORKER: itemsWorker,
        STAFF: itemsWorker,
        COORDINADOR: itemsWorker,
    };

    return (
        <Layout className={styles.container}>
            <Head>
                {title ? (
                    <title>{` ${title} | ${appName} `}</title>
                ) : (
                    <title> {appName} </title>
                )}
            </Head>
            <div>
                <div className={styles.siderContainer}>
                    <Sider
                        trigger={null}
                        collapsible
                        collapsed={collapsed}
                        collapsedWidth={width < 768 ? 0 : 80}
                        className={styles.sider}
                    >
                        {/* <div className={styles.bannerContainer}>
              <div className={styles.banner}></div>
            </div> */}
                        <div
                            className={styles.logoSider}
                            style={{
                                padding: collapsed
                                    ? "1rem .25rem"
                                    : "1.8rem 1rem",
                            }}
                        >
                            <Image src={logo} width={170} height={40} alt="" />
                        </div>
                        <div>
                            <Menu
                                theme="dark"
                                mode="inline"
                                defaultSelectedKeys={[`${selectedKey}`]}
                                defaultOpenKeys={[`${submenu}`]}
                                items={
                                    user?.role
                                        ? switchItems[user?.role]
                                        : itemsWorker
                                }
                            />
                        </div>
                    </Sider>
                </div>
            </div>
            <Layout>
                <Header className={styles.header}>
                    <div className={styles.flexHeader}>
                        <div>
                            <Button
                                type="primary"
                                icon={
                                    collapsed ? (
                                        <MenuUnfoldOutlined />
                                    ) : (
                                        <MenuFoldOutlined />
                                    )
                                }
                                onClick={() => setCollapsed(!collapsed)}
                            />
                        </div>
                        <div>
                            <Space>
                                <HeaderLayout transparent />
                            </Space>
                        </div>
                    </div>
                </Header>
                <Layout>
                    <Content className={styles.content}>
                        {width < 768 && !collapsed ? (
                            <Skeleton active />
                        ) : (
                            children
                        )}
                    </Content>
                </Layout>
            </Layout>
        </Layout>
    );
};
