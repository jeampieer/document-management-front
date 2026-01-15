import { useAxiosStandardProcesses } from "@/hooks/standard/useAxiosStandardProcesses";
import { IStandard } from "@/interfaces/standard";
import {
    Button,
    Progress,
    ProgressProps,
    StepProps,
    Steps,
    StepsProps,
} from "antd";
import React, { useEffect, useState } from "react";

interface Props {
    standard: IStandard;
}

export const PercentagePicProcessesProgress = ({ standard }: Props) => {
    const { standardProcesses, getFiltered, loading } = useAxiosStandardProcesses();
    const [currentStep, setCurrentStep] = useState<number>(0);
    const [statusStep, setStatusStep] =
        useState<ProgressProps["status"]>("active");

    const calculatePercentage = () => {
        if (standardProcesses.length <= 1) return 0; // Avoid division by zero
        return (currentStep / (standardProcesses.length - 1)) * 100;
    };

    useEffect(() => {
        if (!standard?.id) return;
        getFiltered(
            { filter: { standard: standard?.id }, order_by: "process__order" },
            1
        );
    }, [standard]);

    useEffect(() => {
        setStatusStep("active");
        const currentProcessIndex = standardProcesses.findIndex(
            (process) => process.processModel?.id === standard.process
        );
        if (standardProcesses[currentProcessIndex]?.status === "OBSERVADO") {
            setStatusStep("exception");
        }
        /* if ( standardProcesses[currentProcessIndex]?.status === "ACEPTADO" ) {
            setStatusStep("success");
        } */
        setCurrentStep(currentProcessIndex);
    }, [standardProcesses, standard.process]);

    return (
        <div>
            <Progress
                percent={calculatePercentage()}
                size="small"
                status={statusStep}
            />
        </div>
    );
};
