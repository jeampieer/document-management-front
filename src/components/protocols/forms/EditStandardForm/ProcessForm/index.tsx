import { PartitionOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Modal, Select, message } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import React, { useContext, useEffect, useState } from "react";
import { ProtocolProcessTable } from "../../../tables/ProtocolProcessTable";
import { useAxiosStandardProcesses } from "@/hooks/standard/useAxiosStandardProcesses";
import { IStandard } from "@/interfaces/standard";
import { renderStatusStandard } from "@/components/general/renders";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { listStandardStatus } from "@/helpers/variables/standard";

const TitleCard = ({ title }: { title: string }) => {
    return (
        <div style={{ width: "100%", display: "flex" }}>
            <span
                style={{
                    textTransform: "uppercase",
                    color: "var(--main-color)",
                    fontWeight: 600,
                }}
            >
                {title}
            </span>
        </div>
    );
};

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    size?: SizeType;
    name?: string;
    id: number;
    record?: IStandard;
}

export const EditGeneralStandardModal = ({
    setChanges,
    size = "middle",
    name = "Gestionar procesos",
    id,
    record,
}: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const [filters, setFilters] = useState<{}>({
        filter: { standard: id },
        order_by: "process__order",
    });
    const [page, setPage] = useState(1);
    const [changes, setChangesStandardProcesses] = useState(false);

    const {
        standardProcesses,
        getFiltered,
        loading: loadingStandardProcesses,
        count,
    } = useAxiosStandardProcesses();
    const { edit } = useAxiosStandards();
    const [loadingValidationButton, setLoadingValidationButton] =
        useState(false);
    const { user } = useContext(AuthContext);

    const onEditStandard = async (values: Partial<IStandard>) => {
        if (!user?.id) return;
        console.log("id", id);
        const body = {
            review_by: user?.id,
            status: values?.status,
        };
        const { status } = await edit(id, body);
        if (status) setLoadingValidationButton(false);
        if (status === 200) {
            setChanges((prev) => !prev);
            message.success("Protocolo actualizado");
        }
    };

    useEffect(() => {
        getFiltered(filters, page);
    }, [filters, page, changes]);

    return (
        <div>
            <Modal
                title="Gestión de procesos del ESTÁNDAR"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                okButtonProps={{ disabled: true }}
                confirmLoading={loading}
                width={"75rem"}
                maskClosable={false}
            >
                <div>
                    <div style={{ margin: "1rem 0" }}>
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "space-between",
                            }}
                        >
                            <span>Estado del Protocolo General</span>
                        </div>
                    </div>
                    <div>
                        <ProtocolProcessTable
                            count={count}
                            loading={loadingStandardProcesses}
                            page={page}
                            standardProceses={standardProcesses}
                            setChanges={setChangesStandardProcesses}
                            setPage={setPage}
                        />
                    </div>
                </div>
            </Modal>
            <div>
                <Button
                    icon={<PartitionOutlined />}
                    type="primary"
                    onClick={() => setOpen(true)}
                    size={size}
                >
                    {name}
                </Button>
            </div>
        </div>
    );
};
