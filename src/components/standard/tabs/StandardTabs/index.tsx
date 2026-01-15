import { Tabs } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { TabsProps } from "antd/lib";
import { PendienteTab } from "./PendienteTab";
import { AceptadoTab } from "./AceptadoTab";
import { ObservadoTab } from "./ObservadoTab";
import { EliminadoTab } from "./EliminadoTab";
import { FinalizadoTab } from "./FinalizadoTab";
import { PendienteForMeTab } from "./PendienteForMeTab";
import { AuthContext } from "@/context/auth";

export const StandardTabs = () => {
    const { user } = useContext(AuthContext);
    const router = useRouter();
    const { tab } = router.query;
    const { TabPane } = Tabs;
    const [tabs, setTab] = useState("pendienteForMe");

    useEffect(() => {
        if (!user?.team) {
            // Si el usuario no tiene equipo, cambia la pestaña por defecto a "pendiente"
            setTab("pendiente");
        }
    }, [user?.team]);

    useEffect(() => {
        if (typeof tab === "string" && tab !== "default") setTab(tab);
    }, [tab]);

    const items: TabsProps["items"] = [
        ...(user?.role !== "COORDINADOR"
            ? [
                  {
                      key: "pendienteForMe",
                      label: "Mis pendientes",
                      children: <PendienteForMeTab />,
                  },
              ]
            : []),
        {
            key: "pendiente",
            // Cambia el label si el usuario no tiene equipo
            label: user?.team ? "Pendientes por equipo" : "Pendientes",
            children: <PendienteTab />,
        },
        // Solo agregar el tab "Aceptados" si user.role no es 'ADMIN'
        ...(user?.role !== "COORDINADOR"
            ? [
                  {
                      key: "aceptado",
                      label: "Aceptados",
                      children: <AceptadoTab />,
                  },
              ]
            : []),
        {
            key: "observado",
            label: "Observados",
            children: <ObservadoTab />,
        },
        {
            key: "finalizado",
            label: "Finalizados",
            children: <FinalizadoTab />,
        },
        {
            key: "eliminados",
            label: "Eliminados",
            children: <EliminadoTab />,
        },
    ];

    return (
        <div>
            <Tabs
                tabPosition="top"
                tabBarStyle={{ fontWeight: 600 }}
                tabBarGutter={24}
                size="small"
                destroyInactiveTabPane
                activeKey={tabs}
                onChange={setTab}
                items={items}
            />
        </div>
    );
};
