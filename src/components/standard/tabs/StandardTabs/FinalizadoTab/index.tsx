import { TitleCard } from "@/components/general/TitleCard";
import { AddStandardButton } from "@/components/standard/buttons/AddStandardButton";
import { StandardFilter } from "@/components/standard/filters/StandardFilter";
import { AddStandardModal } from "@/components/standard/modals/AddStandardModal";
import { StandardTable } from "@/components/standard/tables/StandardTable";
import { AuthContext } from "@/context/auth";
import { useAxiosStandardDocuments } from "@/hooks/standard";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";

export const FinalizadoTab = () => {
    const statusTab = "FINALIZADO";
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({
        filter: { state: true, status: statusTab, is_protocol: false },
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
                title={<TitleCard title="ESTANDARES" />}
                extra={<Space></Space>}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <StandardFilter
                            statusTab={statusTab}
                            setFilters={setFilters}
                            loading={loading}
                            setPage={setPage}
                            count={count}
                        />
                    </div>
                    <div>
                        <StandardTable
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
