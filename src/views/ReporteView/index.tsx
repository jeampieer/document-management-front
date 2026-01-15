import { TitleCard } from "@/components/general/TitleCard";
import { Card, Space } from "antd";
import React from "react";
import styles from "./styles.module.css";

export const ReporteView = () => {
    return (
        <div>
            <Card
                title={<TitleCard title="Dashboard" />}
                extra={<Space></Space>}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div className={styles.container}>
                        {/* <iframe
                            title="BI_REPORTE_V1.0"
                            src="https://app.powerbi.com/view?r=eyJrIjoiMzc2OWQxYzktZjMzMC00OTEyLWEzMWMtODk1NTcyMDk2NjNmIiwidCI6IjAwMDE1ZDkyLTIxYWQtNDhhOC04NDQ1LWE3ZDY4YmY4OTliZCIsImMiOjR9"
                            allowFullScreen={true}
                        ></iframe> */}
                        <iframe
                            title="BI_EMPRESA_V1.0"
                            width="1140"
                            height="541.25"
                            src="https://app.powerbi.com/reportEmbed?reportId=bf654a54-fe5d-444f-b8a0-1b84df462768&autoAuth=true&ctid=f77ba3e9-7516-4f48-9e40-5616ac499c92"
                            frameBorder="0"
                            allowFullScreen={true}
                        ></iframe>
                    </div>
                </Space>
            </Card>
        </div>
    );
};
