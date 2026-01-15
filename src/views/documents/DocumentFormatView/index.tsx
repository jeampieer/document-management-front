import { AddDocumentFormatModal } from "@/components/documents/modals/AddDocumentFormatModal";
import { DocumentTable } from "@/components/documents/tables/DocumentTable";
import { TitleCard } from "@/components/general/TitleCard";
import { useRouter } from "next/router";
import {
    useAxiosStandardDocuments,
    useAxiosStandardProcesses,
    useAxiosStandards,
} from "@/hooks/standard";
import standards from "@/pages/standard";
import { Button, Card, Form, message, Popconfirm, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { StandardFormatter } from "@/utils/formatters/standard";
import { AuthContext } from "@/context/auth";
import { BackToStandardPageButton } from "@/components/standard/buttons/BackToStandardPageButton";
import { UserManagerForm } from "../UserManagerForm";

interface Props {
    id: number;
}

export const DocumentFormatView = ({ id: standardId }: Props) => {
    const router = useRouter();
    const [form] = Form.useForm();
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({
        filter: { standard: standardId },
        order_by: "created",
    });
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [forceUpdate, setForceUpdate] = useState(0);

    const {
        standardProcesses,
        getFiltered: getFilteredStandardsProcess,
        edit: editSP,
        loading: loadingStandardProcesses,
        sendEmail,
    } = useAxiosStandardProcesses();

    const { edit, standards, getFiltered: getStandards } = useAxiosStandards();

    const {
        standardDocuments,
        getFiltered: getFilteredSD,
        edit: editSD,
        loading: loadingStandardDocuments,
        count,
    } = useAxiosStandardDocuments();

    const showPopconfirm = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };

    const endElaboration = async () => {
        console.log("Hola inicio");
        setLoading(true);
        try {
            const selectedUser = form.getFieldValue("username");

            if (!selectedUser) {
                message.error("Por favor, selecciona un gerente.");
                setLoading(false);
                return;
            }

            const processElaborationId = standardProcesses.find(
                (p) => p.processModel?.order === 1
            )?.id;

            if (processElaborationId) {
                console.log("processElaborationId", processElaborationId);
                await editSP(processElaborationId, { status: "ACEPTADO" });
            }

            const processStandardReviewId = standardProcesses.find(
                (p) => p.processModel?.order === 2
            )?.id;

            const processReviewId = standardProcesses.find(
                (p) => p.processModel?.order === 2
            )?.process;

            if (processStandardReviewId) {
                console.log("Hola");
                await editSP(processStandardReviewId, {
                    review_by: selectedUser,
                });
                const { status, fieldsErrors } = await edit(standardId, {
                    process: processReviewId,
                });
                if (status === 200) {
                    if (processStandardReviewId && selectedUser) {
                        const { status: statusSendEmail } = await sendEmail(
                            selectedUser,
                            processStandardReviewId,
                            "REVIEW_ASSIGNED"
                        );
                        if (statusSendEmail === 200) {
                            setChanges((prev) => !prev);
                            message.success("Elaboración finalizada con éxito");
                            message.success("Correo enviado a Revisor");
                            if (standards[0]?.isProtocol) {
                                router.push("/protocols");
                            } else {
                                router.push("/standard");
                            }
                        }
                    }
                } else if (fieldsErrors) {
                    form.setFields(fieldsErrors);
                }
            }
        } catch (error) {
            message.error("Hubo un error al finalizar la elaboración.");
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    useEffect(() => {
        getFilteredSD(filters, page);
    }, [filters, page, changes]);

    const [filters2, setFilters2] = useState<{}>({
        filter: { standard: standardId },
        order_by: "process__order",
    });

    useEffect(() => {
        getFilteredStandardsProcess(filters2, page);
    }, [filters2, page, changes, forceUpdate]);

    useEffect(() => {
        if (standardId) {
            getStandards({ filter: { pk: standardId } });
        }
    }, [standardId]);

    return (
        <div>
            <Card
                title={<TitleCard title="LISTA DE DOCUMENTOS" />}
                extra={
                    <Space>
                        {/* <AddDocumentFormatModal
                            setChanges={setChanges}
                            id={standardId}
                        /> */}
                        {(user?.team === 1 || user?.role === "ADMIN") && (
                            <AddDocumentFormatModal
                                setChanges={setChanges}
                                standard={standards[0]}
                            />
                        )}
                        <BackToStandardPageButton standard={standards[0]} />
                    </Space>
                }
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        {/* <DocumentFormatFilter 
                            setFilters = {setFilters}
                            loading = {loading}
                            setPage={setPage}
                        /> */}
                    </div>
                    <div>
                        <DocumentTable
                            count={count}
                            loading={loadingStandardDocuments}
                            page={page}
                            setChanges={setChanges}
                            setPage={setPage}
                            documents={standardDocuments}
                            standard={standards[0]}
                        />
                    </div>

                    {(user?.team === 1 || user?.role === "ADMIN") && (
                        <div>
                            <UserManagerForm
                                form={form}
                                standardId={standardId}
                            />
                        </div>
                    )}
                    {(user?.team === 1 || user?.role === "ADMIN") && (
                        <div style={{ marginTop: "0.5rem" }}>
                            <Popconfirm
                                title="Guardar"
                                description="¿Está seguro de guardar la información?"
                                open={open}
                                onConfirm={endElaboration}
                                okButtonProps={{ loading: loading }}
                                onCancel={handleCancel}
                            >
                                <Button
                                    type="primary"
                                    block
                                    loading={loading}
                                    onClick={showPopconfirm}
                                    disabled={standardDocuments?.length === 0}
                                >
                                    Finalizar Elaboración
                                </Button>
                            </Popconfirm>
                        </div>
                    )}
                </Space>
            </Card>
        </div>
    );
};
