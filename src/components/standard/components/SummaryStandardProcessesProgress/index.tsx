import { useAxiosStandardProcesses } from "@/hooks/standard/useAxiosStandardProcesses";
import { IStandard } from "@/interfaces/standard";
import { Button, StepProps, Steps, StepsProps } from "antd";
import React, { useEffect, useState } from "react";

interface Props {
    standard: IStandard;
}

export const SummaryPicProcessesProgress = ({ standard }: Props) => {
    const [items, setItems] = useState<StepProps[]>([]);
    const { standardProcesses, getFiltered, loading } = useAxiosStandardProcesses();
    const [currentStep, setCurrentStep] = useState<number>(0);
    const [statusStep, setStatusStep] =
        useState<StepsProps["status"]>("process");

    useEffect(() => {
        if (!standard?.id) return;
        getFiltered(
            { filter: { standard: standard?.id }, order_by: "process__order" },
            1
        );
    }, [standard]);

    useEffect(() => {
        const stepItems = standardProcesses.map((process, index) => {
            return {
                title: process.processModel?.name,
                description: `${process?.reviewByModel?.firstName || ""} ${
                    process?.reviewByModel?.lastName || ""
                } ${
                    process?.reviewByModel?.middleName || ""
                }`,
            };
        });

        setItems(stepItems);
        setStatusStep("process");
        const currentProcessIndex = standardProcesses.findIndex(
            (process) => process.processModel?.id === standard.process
        );
        if (standardProcesses[currentProcessIndex]?.status === "OBSERVADO") {
            setStatusStep("error");
        }
        setCurrentStep(currentProcessIndex);
    }, [standardProcesses, standard.process]);

    return (
        <div style={{ padding: "1rem" }}>
            <Steps
                size="small"
                current={currentStep}
                status="process"
                direction="vertical"
                items={items}
            />
        </div>
    );
};
