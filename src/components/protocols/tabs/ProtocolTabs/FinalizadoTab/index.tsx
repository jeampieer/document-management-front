import { TitleCard } from "@/components/general/TitleCard";
import { ProtocolFilter } from "@/components/protocols/filters/ProtocolFilter";
import { ProtocolTable } from "@/components/protocols/tables/ProtocolTable";
import { AddStandardButton } from "@/components/protocols/buttons/AddStandardButton";
import { AddStandardModal } from "@/components/protocols/modals/AddStandardModal";
import { AuthContext } from "@/context/auth";
import { useAxiosStandardDocuments } from "@/hooks/standard";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";

export const FinalizadoTab = () => {
    const statusTab = "FINALIZADO";
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({
        filter: { state: true, status: statusTab, is_protocol: true },
    });
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standards, getFiltered, loading, count } = useAxiosStandards();

    useEffect(() => {
        getFiltered(filters, page);
    }, [filters, page, changes]);

    return (
        <div>
            <Card
                title={<TitleCard title="PROTOCOLOS" />}
                extra={<Space></Space>}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <ProtocolFilter
                            statusTab={statusTab}
                            setFilters={setFilters}
                            loading={loading}
                            setPage={setPage}
                            count={count}
                        />
                    </div>
                    <div>
                        <ProtocolTable
                            count={count}
                            loading={loading}
                            page={page}
                            setChanges={setChanges}
                            setPage={setPage}
                            standards={standards}
                        />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
