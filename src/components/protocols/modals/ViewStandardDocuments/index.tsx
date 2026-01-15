import {
    EyeOutlined,
    FileDoneOutlined,
    FileOutlined,
    FileTextOutlined,
    ProfileOutlined,
} from "@ant-design/icons";
import { Button, Modal, Tooltip, Tree } from "antd";
import React, { useEffect, useState } from "react";
import { IStandard } from "@/interfaces/standard";
import {
    useAxiosStandardDocuments,
    useAxiosStandardProcesses,
} from "@/hooks/standard";
import styles from "./styles.module.css";
import { URL_MEDIA } from "@/helpers/variables/urls";

interface Props {
    standard: IStandard;
}

export const ViewStandardDocumentsModal = ({ standard }: Props) => {
    const [open, setOpen] = useState(false);
    const [filters, setFilters] = useState<{}>({
        filter: { standard: standard.id },
    });

    const { standardDocuments, getFiltered, loading } =
        useAxiosStandardDocuments();

    const {
        standardProcesses,
        getFiltered: getSP,
        loading: loadingSP,
    } = useAxiosStandardProcesses();

    const principalDocument = standardDocuments.find((doc) => doc.type);
    const secondaryDocuments = standardDocuments.filter((doc) => !doc.type);

    const reviewerName =
        standardProcesses.length > 0 && standardProcesses[0].reviewByModel
            ? `${standardProcesses[0].reviewByModel.firstName} ${standardProcesses[0].reviewByModel.lastName} ${standardProcesses[0].reviewByModel.middleName}`
            : "Desconocido";

    useEffect(() => {
        if (!open) return;
        getFiltered(filters, 1);
        getSP({ standard: standard.id, process__order: 1 }, 1);
    }, [filters, open]);

    return (
        <div>
            <Modal
                open={open}
                title="Documentos del Protocolo"
                width={"64rem"}
                onCancel={() => setOpen(false)}
                onOk={() => setOpen(false)}
                footer={null}
            >
                <div className={styles.container}>
                    <div className={styles.treeContainer}>
                        <div className={styles.mainDocument}>
                            <FileDoneOutlined className={styles.icon} />
                            <a
                                href={`${URL_MEDIA}${principalDocument?.attachmentCompleted}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.documentLink}
                            >
                                {principalDocument?.name}
                            </a>
                        </div>
                        <div className={styles.branches}>
                            {secondaryDocuments.map((doc, index) => (
                                <div key={index} className={styles.branch}>
                                    <div className={styles.branchLine}></div>
                                    <div className={styles.branchContent}>
                                        <FileTextOutlined
                                            className={styles.icon}
                                        />
                                        <a
                                            href={`${URL_MEDIA}${doc.attachmentCompleted}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.documentLink}
                                        >
                                            {doc.name}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={styles.reviewerInfo}>
                        Elaborado por: {reviewerName}
                    </div>
                </div>
            </Modal>
            <Tooltip title="Ver Documentos">
                <Button
                    type="primary"
                    icon={<ProfileOutlined />}
                    onClick={() => setOpen(true)}
                />
            </Tooltip>
        </div>
    );
};
