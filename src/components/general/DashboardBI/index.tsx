import React, { useContext, useEffect } from "react";
import styles from "./Dashboard.module.css";
import { Space } from "antd";

export const DashboardBI = () => {
    return (
        <div>
            <Space direction="vertical" size={16} style={{ width: "100%" }}>
                <div className={styles.container}>
                    <iframe
                        title="BI_STANDARD_V1.0"
                        src="https://app.powerbi.com/reportEmbed?reportId=bf654a54-fe5d-444f-b8a0-1b84df462768&autoAuth=true&ctid=f77ba3e9-7516-4f48-9e40-5616ac499c92"
                        allowFullScreen={true}
                    ></iframe>
                </div>
            </Space>
        </div>
    );
};

export default DashboardBI;
