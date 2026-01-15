import { Button, Form, Modal, Tooltip, message } from "antd";
import React, { useEffect, useState } from "react";
import { SettingOutlined } from "@ant-design/icons";
import { IStandard, IStandardProcess } from "@/interfaces/standard";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IStandard;
}

export const EditProcessModal = ({ setChanges, record }: Props) => {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [spElaboration, setSPE] = useState<IStandardProcess>();
    const [spReview, setSPR] = useState<IStandardProcess>();

    const { edit } = useAxiosStandards();
    const {
        standardProcesses,
        sendEmail,
        edit: editStandardProcess,
        getFiltered: getFilteredStandardsProcess,
    } = useAxiosStandardProcesses();

    const onConfirmChange = async () => {
        if (!record.id) return;
        setLoading(true);

        console.log("Record ID:", record.id);

        const formData = new FormData();
        formData.append("process", "1");

        const { status } = await edit(record.id, formData);
        if (status === 200 && spElaboration) {
            message.success("Proceso actualizado a Elaboración");
            const { status: statusSP } = await editStandardProcess(
                spElaboration.id,
                {
                    status: "PENDIENTE",
                }
            );
            if (statusSP === 200) {
                const { status: statusEmail } = await sendEmail(
                    record.user,
                    spElaboration.id,
                    "BACKTO_ELABORATION"
                );
                if (statusEmail === 200) {
                    message.success("Correo enviado a elaborador");
                }
                setChanges((prev) => !prev);
                console.log("StandardProcesses:", standardProcesses);
                setLoading(false);
                setOpen(false);
            }
        }
    };

    useEffect(() => {
        getFilteredStandardsProcess(
            {
                filter: { standard: record.id },
            },
            1
        );
    }, []);

    useEffect(() => {
        const processE = standardProcesses.find(
            (sp) => sp.processModel?.order === 1
        );
        const processR = standardProcesses.find(
            (sp) => sp.processModel?.order === 2
        );

        if (processE && processR) {
            setSPE(processE);
            setSPR(processR);
        }
    }, [standardProcesses]);

    return (
        <div>
            <Modal
                title="REGRESAR A ELABORACIÓN"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={onConfirmChange}
                confirmLoading={loading}
            >
                <p>
                    ¿Seguro que desea modificar el estado de Revisión a
                    Elaboración?
                </p>
            </Modal>
            {record?.process === 2 && spReview?.status === "PENDIENTE" && (
                <Tooltip title="Modificar de Revisión a Elaboración">
                    <Button
                        icon={<SettingOutlined />}
                        type="primary"
                        onClick={() => setOpen(true)}
                        disabled={record.processModel?.name !== "Revisión"}
                    />
                </Tooltip>
            )}
        </div>
    );
};
