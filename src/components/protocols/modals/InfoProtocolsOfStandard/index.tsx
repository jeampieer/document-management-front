import { ProtocolTable } from "@/components/protocols/tables/ProtocolTable";
import { ProtocolTableOfStandard } from "@/components/protocols/tables/ProtocolTableOfStandard";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard";
import { IStandard } from "@/interfaces/standard";
import { EyeOutlined } from "@ant-design/icons";
import { Button, Modal, Tooltip } from "antd";
import { useContext, useEffect, useState } from "react";

interface Props {
    standard: IStandard;
}

export const InfoProtocolsOfStandardModal = ({ standard }: Props) => {
    const { user } = useContext(AuthContext);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const {
        standards,
        getFiltered,
        loading: loadingStandards,
        count,
    } = useAxiosStandards();

    useEffect(() => {
        if (standard) {
            getFiltered(
                { filter: { standard: standard?.id, is_protocol: true } },
                page
            );
        }
    }, [page, changes, standard]);

    return (
        <div>
            <Modal
                title="Protocolos"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => () => setOpen(false)}
                okButtonProps={{ disabled: true }}
                confirmLoading={loading}
                width={"75rem"}
                maskClosable={false}
            >
                <div>
                    <div>
                        <ProtocolTableOfStandard
                            count={count}
                            loading={loading}
                            page={page}
                            setChanges={setChanges}
                            setPage={setPage}
                            standards={standards}
                        />
                    </div>
                </div>
            </Modal>
            <div>
                <Tooltip title="Ver Protocolos">
                    <Button
                        icon={<EyeOutlined />}
                        type="primary"
                        onClick={() => setOpen(true)}
                    ></Button>
                </Tooltip>
            </div>
        </div>
    );
};
