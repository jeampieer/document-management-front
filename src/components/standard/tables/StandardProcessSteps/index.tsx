import React from "react";
import { Steps } from "antd";
import { SolutionOutlined, CheckCircleFilled } from "@ant-design/icons";
import { IStandardProcess } from "@/interfaces/standard";

interface Props {
    standardProcesses: IStandardProcess[];
    currentProcessId: number;
}

export const StandardProcessSteps = ({
    standardProcesses,
    currentProcessId,
}: Props) => {
    const stepsItems = standardProcesses.map((process) => ({
        title: process.processModel?.name.toUpperCase() || "Proceso",
        icon:
            process.status === "ACEPTADO" ? (
                <CheckCircleFilled />
            ) : (
                <SolutionOutlined />
            ),
    }));

    const currentIndex = standardProcesses.findIndex(
        (process) => process.processModel?.id === currentProcessId
    );

    return (
        <div style={{ overflow: "auto" }}>
            <Steps current={currentIndex} items={stepsItems} />
        </div>
    );
};
