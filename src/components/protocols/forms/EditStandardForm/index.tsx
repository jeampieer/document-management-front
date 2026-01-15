import { Button, Form, Popconfirm, Spin, message } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { StandardFormatter } from "@/utils/formatters/standard";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { useRouter } from "next/router";
import styles from "./styles.module.css";
import { DocumentsTableReviewer } from "./DocumentsTableReviewer";
import { ProtocolProcessTable } from "../../tables/ProtocolProcessTable";
import {
    useAxiosStandardDocuments,
    useAxiosStandardProcesses,
} from "@/hooks/standard";
import { ProtocolProcessSteps } from "../../tables/ProtocolProcessSteps";
import { UserManagerForm } from "./UserManagerForm";
import { DocumentsTableApprover } from "./DocumentsTableApprover";
import Confetti from "react-confetti";

interface Props {
    id: number;
}

export const EditStandardForm = ({ id: standardId }: Props) => {
    const [form] = Form.useForm();
    const { user } = useContext(AuthContext);
    const router = useRouter();
    const [changes, setChanges] = useState(false);
    const [userRevisionId, setUserRevisionId] = useState<number>();
    const [userApproverId, setUserApproverId] = useState<number>();
    const [forceUpdate, setForceUpdate] = useState(0);
    const [open, setOpen] = useState(false);
    const [allDocumentsApproved, setAllDocumentsApproved] = useState(false);
    const [allDocumentsRevised, setAllDocumentsRevised] = useState(false);
    const [hasObservedDocuments, setHasObservedDocuments] = useState(false);
    const [hasObservedDocumentsApprover, setHasObservedDocumentsApporver] =
        useState(false);
    const [confettiActive, setConfettiActive] = useState(false);

    const {
        standardProcesses,
        getFiltered: getFilteredStandardsProcess,
        edit: editSP,
        loading: loadingStandardProcesses,
        sendEmail,
        count,
    } = useAxiosStandardProcesses();

    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const {
        create: createStandard,
        getFiltered: getFilteredStandards,
        edit,
        standards,
        loading: loadingStandards,
    } = useAxiosStandards();

    const {
        standardDocuments,
        getFiltered: getSD,
        edit: editSD,
        loading: loadingSD,
    } = useAxiosStandardDocuments();

    const showPopconfirm = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };

    const onFinish = async (values: any) => {
        const dataStandard = StandardFormatter.toDB(values);
        dataStandard.created_by = user?.id;
        console.log("DATAPIC", dataStandard);
    };

    const endReview = async () => {
        setLoading(true);
        try {
            const selectedUser = form.getFieldValue("username");

            if (!selectedUser) {
                message.error("Por favor, selecciona un gerente.");
                setLoading(false);
                return;
            }

            const updatedDocuments = standardDocuments.map(async (doc) => {
                return await editSD(doc.id, {
                    review_by: user?.id,
                    approver_by: selectedUser,
                });
            });

            await Promise.all(updatedDocuments);

            const processRevisionId = standardProcesses.find(
                (p) => p.processModel?.order === 2
            )?.id;

            if (processRevisionId) {
                await editSP(processRevisionId, { status: "ACEPTADO" });
            }

            const processApproverId = standardProcesses.find(
                (p) => p.processModel?.order === 3
            )?.id;

            const processApprovId = standardProcesses.find(
                (p) => p.processModel?.order === 3
            )?.process;

            if (processApproverId && processApprovId) {
                await edit(standardId, { process: processApprovId });
                const { status: statusSP } = await editSP(processApproverId, {
                    review_by: selectedUser,
                });
                if (statusSP === 200) {
                    const { status: statusSendEmail } = await sendEmail(
                        selectedUser,
                        processApproverId,
                        "APPROV_ASSIGNED"
                    );
                    if (statusSendEmail === 200) {
                        setChanges((prev) => !prev);
                        message.success("Revisión finalizada con éxito");
                        message.success("Correo enviado a Aprobador");
                        setForceUpdate((prev) => prev + 1);
                    }
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la revisión.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const endApprov = async () => {
        setLoading(true);
        try {
            const processApprov = standardProcesses.find(
                (p) => p.processModel?.order === 3
            );

            if (processApprov) {
                await editSP(processApprov.id, { status: "ACEPTADO" });
                const { status: statusStandard } = await edit(standardId, {
                    status: "FINALIZADO",
                });
                if (statusStandard === 200) {
                    const { status: statusSendEmail } = await sendEmail(
                        processApprov.reviewBy,
                        processApprov.id,
                        "FINAL_APPROVAL"
                    );
                    if (statusSendEmail === 200) {
                        setChanges((prev) => !prev);
                        message.success("Aprobación finalizada con éxito");
                        message.success("Correo de Aprobación final enviado");

                        setConfettiActive(true);

                        message.success(
                            "¡Felicitaciones! El Protocolo ha sido finalizado exitosamente."
                        );

                        setTimeout(() => setConfettiActive(false), 7000);

                        setForceUpdate((prev) => prev + 1);
                    }
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la aprobación.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const endObsReview = async () => {
        setLoading(true);
        try {
            const userElaborationId = standardProcesses.find(
                (p) => p.processModel?.order === 1
            )?.reviewBy;
            const spReviewId = standardProcesses.find(
                (p) => p.processModel?.order === 2
            )?.id;
            if (!spReviewId) return;
            const { status: statusSP } = await editSP(spReviewId, {
                status: "OBSERVADO",
            });
            const { status: statusStandard } = await edit(standardId, {
                status: "OBSERVADO",
            });
            if (statusStandard === 200) {
                const { status: statusSendEmail } = await sendEmail(
                    userElaborationId,
                    standardProcesses[0]?.id,
                    "REVIEW_OBSERVED"
                );
                if (statusSendEmail === 200) {
                    setChanges((prev) => !prev);
                    message.success("Revisión observada");
                    message.success("Correo enviado a elaborador");
                    setForceUpdate((prev) => prev + 1);
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la revisión.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const endObsByElaborationReview = async () => {
        setLoading(true);
        try {
            const spReview = standardProcesses.find(
                (p) => p.processModel?.order === 2
            );
            if (!spReview) return;
            const { status: statusSP } = await editSP(spReview.id, {
                status: "PENDIENTE",
            });
            const { status: statusStandard } = await edit(standardId, {
                status: "PENDIENTE",
            });
            if (statusStandard === 200) {
                const { status: statusSendEmail } = await sendEmail(
                    spReview.reviewBy,
                    spReview.id,
                    "REVIEW_CORRECTION"
                );
                if (statusSendEmail === 200) {
                    setChanges((prev) => !prev);
                    message.success(
                        "Levantamiento de observaciones se realizó con éxito"
                    );
                    message.success("Correo enviado a revisor");
                    setForceUpdate((prev) => prev + 1);
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la revisión.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const endObsApprov = async () => {
        setLoading(true);
        try {
            const userElaborationId = standardProcesses.find(
                (p) => p.processModel?.order === 1
            )?.reviewBy;
            const spApprovId = standardProcesses.find(
                (p) => p.processModel?.order === 3
            )?.id;
            if (!spApprovId) return;
            const { status: statusSP } = await editSP(spApprovId, {
                status: "OBSERVADO",
            });
            const { status: statusStandard } = await edit(standardId, {
                status: "OBSERVADO",
            });
            if (statusStandard === 200) {
                const { status: statusSendEmail } = await sendEmail(
                    userElaborationId,
                    standardProcesses[0]?.id,
                    "APPROV_OBSERVED"
                );
                if (statusSendEmail === 200) {
                    setChanges((prev) => !prev);
                    message.success("Aprobación observada");
                    message.success("Correo enviado a elaborador");
                    setForceUpdate((prev) => prev + 1);
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la revisión.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const endObsByElaborationApprov = async () => {
        setLoading(true);
        try {
            const spReview = standardProcesses.find(
                (p) => p.processModel?.order === 2
            );
            const spApprov = standardProcesses.find(
                (p) => p.processModel?.order === 3
            );
            if (!spReview || !spApprov) return;
            const { status: statusSPR } = await editSP(spReview.id, {
                status: "PENDIENTE",
            });
            const { status: statusSPA } = await editSP(spApprov.id, {
                status: "PENDIENTE",
            });
            const { status: statusStandard } = await edit(standardId, {
                process: 2,
                status: "PENDIENTE",
            });
            if (statusStandard === 200) {
                const promises = standardDocuments.map(async (doc) => {
                    if (doc.statusByApprover === "PENDIENTE") {
                        return await editSD(doc.id, {
                            status_by_reviewer: "PENDIENTE",
                        });
                    }
                });
                await Promise.all(promises);

                const { status: statusSendEmail } = await sendEmail(
                    spReview.reviewBy,
                    spReview.id,
                    "REVIEW_CORRECTION"
                );
                if (statusSendEmail === 200) {
                    setChanges((prev) => !prev);
                    message.success(
                        "Levantamiento de observaciones se realizó con éxito"
                    );
                    message.success("Se retornó al proceso de revisión");
                    message.success("Correo enviado a revisor");
                    setForceUpdate((prev) => prev + 1);
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la revisión.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    useEffect(() => {
        getFilteredStandards({ filter: { pk: standardId, state: true } }, 1);
    }, [forceUpdate]);

    useEffect(() => {
        if (standards.length === 0) return;
        form.setFieldsValue({ ...standards[0] });
    }, [standards, forceUpdate]);

    const [filters, setFilters] = useState<{}>({
        filter: { standard: standardId },
        order_by: "process__order",
    });

    useEffect(() => {
        getFilteredStandardsProcess(filters, page);
    }, [filters, page, changes, forceUpdate]);

    useEffect(() => {
        getSD({ filter: { standard: standardId }, order_by: "created" }, 1);
    }, [standardId, changes, forceUpdate]);

    useEffect(() => {
        const userRevisionId = standardProcesses.find(
            (p) => p.processModel?.order === 2
        )?.reviewBy;
        const userApprovId = standardProcesses.find(
            (p) => p.processModel?.order === 3
        )?.reviewBy;
        if (userRevisionId) {
            setUserRevisionId(userRevisionId);
            setUserApproverId(userApprovId);
        }
    }, [standardProcesses, forceUpdate]);

    useEffect(() => {
        const allApproved = standardDocuments.every(
            (doc) => doc.statusByApprover === "ACEPTADO"
        );
        setAllDocumentsApproved(allApproved);
    }, [standardDocuments, forceUpdate]);

    useEffect(() => {
        const allRevied = standardDocuments.every(
            (doc) => doc.statusByReviewer === "ACEPTADO"
        );
        setAllDocumentsRevised(allRevied);
    }, [standardDocuments, forceUpdate]);

    useEffect(() => {
        const hasObserved = standardDocuments.some(
            (doc) => doc.statusByReviewer === "OBSERVADO"
        );
        setHasObservedDocuments(hasObserved);
    }, [standardDocuments, forceUpdate]);

    useEffect(() => {
        const hasObserved = standardDocuments.some(
            (doc) => doc.statusByApprover === "OBSERVADO"
        );
        setHasObservedDocumentsApporver(hasObserved);
    }, [standardDocuments, forceUpdate]);

    return (
        <div>
            <Form
                name="EditStandard"
                layout="vertical"
                form={form}
                onFinish={onFinish}
            >
                <div className={styles.flex_v_1rem}>
                    <div className={styles.flex_v_1rem}>
                        {loadingStandards && standards.length === 0 ? (
                            <Spin />
                        ) : (
                            <div></div>
                        )}

                        <div>
                            <ProtocolProcessSteps
                                standardProcesses={standardProcesses}
                                currentProcessId={standards[0]?.process}
                            />
                        </div>

                        <div>
                            <ProtocolProcessTable
                                count={count}
                                loading={loadingStandardProcesses}
                                page={page}
                                standardProceses={standardProcesses}
                                setChanges={setChanges}
                                setPage={setPage}
                            />
                        </div>
                        <div>
                            <DocumentsTableReviewer
                                form={form}
                                standardDocuments={standardDocuments}
                                loading={loadingSD}
                                standard={standards[0]}
                                setChanges={setChanges}
                                userRevisionId={userRevisionId}
                                setForceUpdate={setForceUpdate}
                            />
                        </div>
                        {standards[0]?.processModel?.order === 2 &&
                            user?.team === 1 &&
                            !hasObservedDocuments &&
                            standards[0]?.status === "OBSERVADO" && (
                                <div
                                    style={{ marginTop: "0.5rem" }}
                                    className={styles.finalizarRevisionButton}
                                >
                                    <Popconfirm
                                        title="Guardar"
                                        description="¿Está seguro de finalizar el levantamiento de las observaciones?"
                                        open={open}
                                        onConfirm={endObsByElaborationReview}
                                        okButtonProps={{ loading: loading }}
                                        onCancel={handleCancel}
                                    >
                                        <Button
                                            type="primary"
                                            onClick={showPopconfirm}
                                        >
                                            Finalizar Levantamiento de
                                            Observaciones
                                        </Button>
                                    </Popconfirm>
                                </div>
                            )}
                        {standards[0]?.processModel?.order === 2 &&
                            user?.team === 2 &&
                            hasObservedDocuments &&
                            standards[0]?.status !== "OBSERVADO" && (
                                <div
                                    style={{ marginTop: "0.5rem" }}
                                    className={styles.finalizarRevisionButton}
                                >
                                    <Popconfirm
                                        title="Guardar"
                                        description="¿Está seguro de finalizar las observaciones?"
                                        open={open}
                                        onConfirm={endObsReview}
                                        okButtonProps={{ loading: loading }}
                                        onCancel={handleCancel}
                                    >
                                        <Button
                                            type="primary"
                                            onClick={showPopconfirm}
                                        >
                                            Finalizar Observaciones
                                        </Button>
                                    </Popconfirm>
                                </div>
                            )}
                        {standards[0]?.processModel?.order === 2 &&
                            user?.team === 2 &&
                            !hasObservedDocuments && (
                                <div>
                                    <UserManagerForm
                                        form={form}
                                        standardId={standardId}
                                        userRevisionId={userRevisionId}
                                    />
                                </div>
                            )}
                        {standards[0]?.processModel?.order === 3 && (
                            <div>
                                <DocumentsTableApprover
                                    form={form}
                                    standard={standards[0]}
                                    userApproverId={userApproverId}
                                    loading={loadingSD}
                                    setChanges={setChanges}
                                    standardDocuments={standardDocuments}
                                    setForceUpdate={setForceUpdate}
                                />
                            </div>
                        )}
                        {standards[0]?.processModel?.order === 3 &&
                            user?.team === 1 &&
                            !hasObservedDocumentsApprover &&
                            standards[0]?.status === "OBSERVADO" && (
                                <div
                                    style={{ marginTop: "0.5rem" }}
                                    className={styles.finalizarRevisionButton}
                                >
                                    <Popconfirm
                                        title="Guardar"
                                        description="¿Está seguro de finalizar el levantamiento de las observaciones?"
                                        open={open}
                                        onConfirm={endObsByElaborationApprov}
                                        okButtonProps={{ loading: loading }}
                                        onCancel={handleCancel}
                                    >
                                        <Button
                                            type="primary"
                                            onClick={showPopconfirm}
                                        >
                                            Finalizar Levantamiento de
                                            Observaciones
                                        </Button>
                                    </Popconfirm>
                                </div>
                            )}
                    </div>
                    {standards[0]?.processModel?.order === 3 &&
                        user?.team === 3 &&
                        hasObservedDocumentsApprover &&
                        standards[0]?.status !== "OBSERVADO" && (
                            <div
                                style={{ marginTop: "0.5rem" }}
                                className={styles.finalizarRevisionButton}
                            >
                                <Popconfirm
                                    title="Guardar"
                                    description="¿Está seguro de finalizar las observaciones?"
                                    open={open}
                                    onConfirm={endObsApprov}
                                    okButtonProps={{ loading: loading }}
                                    onCancel={handleCancel}
                                >
                                    <Button
                                        type="primary"
                                        onClick={showPopconfirm}
                                    >
                                        Finalizar Observaciones
                                    </Button>
                                </Popconfirm>
                            </div>
                        )}
                    {standards[0]?.processModel?.order === 2 &&
                        !hasObservedDocuments &&
                        user?.team === 2 && (
                            <div style={{ marginTop: "0.5rem" }}>
                                <Popconfirm
                                    title="Guardar"
                                    description="¿Está seguro de guardar la información?"
                                    open={open}
                                    onConfirm={endReview}
                                    okButtonProps={{ loading: loading }}
                                    onCancel={handleCancel}
                                >
                                    <Button
                                        type="primary"
                                        block
                                        disabled={
                                            !allDocumentsRevised ||
                                            userRevisionId !== user?.id
                                        }
                                        onClick={showPopconfirm}
                                    >
                                        Finalizar Revisión
                                    </Button>
                                </Popconfirm>
                            </div>
                        )}
                    {confettiActive && <Confetti />}
                    {standards[0]?.processModel?.order === 3 &&
                        user?.team === 3 &&
                        !hasObservedDocumentsApprover &&
                        standards[0]?.status !== "FINALIZADO" && (
                            <div style={{ marginTop: "0.5rem" }}>
                                <Popconfirm
                                    title="Guardar"
                                    description="¿Está seguro de guardar la información?"
                                    open={open}
                                    onConfirm={endApprov}
                                    okButtonProps={{ loading: loading }}
                                    onCancel={handleCancel}
                                >
                                    <Button
                                        type="primary"
                                        block
                                        disabled={!allDocumentsApproved}
                                        onClick={showPopconfirm}
                                    >
                                        Finalizar Aprobación
                                    </Button>
                                </Popconfirm>
                            </div>
                        )}
                </div>
            </Form>
        </div>
    );
};
