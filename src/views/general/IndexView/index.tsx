import Dashboard from "@/components/general/Dashboard";
import { TitleCard } from "@/components/general/TitleCard";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard";
import { Card, Space, Modal, Button } from "antd";
import { WarningOutlined } from "@ant-design/icons";
import React, { useContext, useEffect, useState } from "react";
import DashboardBI from "@/components/general/DashboardBI";

export const IndexView = () => {
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({});
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [iconColor, setIconColor] = useState("red"); // Estado para cambiar el color del ícono

    const { standards, getFiltered } = useAxiosStandards();

    useEffect(() => {
        if (user?.team === 1 || user?.role === "ADMIN") {
            getFiltered(
                {
                    filter: { user: user.id, status: "OBSERVADO", state: true },
                },
                1
            );
        }
    }, []);

    useEffect(() => {
        if (standards && standards.length > 0) {
            setIsModalVisible(true);
            playNotificationSound(); // Reproduce el sonido cuando se muestra el modal
        }
    }, [standards]);

    // Cambia el color del ícono cada 0.5 segundos
    useEffect(() => {
        const interval = setInterval(() => {
            setIconColor((prevColor) =>
                prevColor === "red" ? "black" : "red"
            );
        }, 500);

        return () => clearInterval(interval);
    }, []);

    const handleModalClick = () => {
        if (standards && standards.length > 0) {
            window.location.href = `/standard/edit/${standards[0].id}`;
        }
    };

    const playNotificationSound = () => {
        const audio = new Audio("/songs/alertSongs/error-8-206492.mp3"); // Ruta al archivo de sonido
        audio.play();
    };

    return (
        <div>
            <Modal
                visible={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null} // Remove default footer
                centered
                width={600}
            >
                <div style={{ textAlign: "center" }}>
                    <WarningOutlined
                        style={{
                            color: iconColor,
                            fontSize: "48px",
                            marginBottom: "16px",
                        }}
                    />{" "}
                    {/* Cambia el color dinámicamente */}
                    <div>
                        <p style={{ color: "red", fontWeight: "bold" }}>
                            ¡ATENCIÓN!
                        </p>
                        <p style={{ color: "red", fontWeight: "bold" }}>
                            {`¡Tienes un documento OBSERVADO! en la Etapa de ${standards[0]?.processModel?.name}`}
                        </p>
                        <p style={{ color: "red", fontWeight: "bold" }}>
                            Estándar :{" "}
                            {`${standards[0]?.standardListModel?.name}`}
                        </p>
                    </div>
                    <Button
                        type="primary"
                        onClick={handleModalClick}
                        style={{ marginTop: "20px" }} // Add margin for spacing
                    >
                        Ver documento
                    </Button>
                </div>
            </Modal>

            <Card
                title={<TitleCard title="Dashboard" />}
                extra={<Space></Space>}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        {/* <Dashboard /> */}
                        <DashboardBI />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
