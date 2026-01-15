import { TitleCard } from "@/components/general/TitleCard";
import { StandardFilter } from "@/components/standard/filters/StandardFilter";
import { StandardFilterEliminated } from "@/components/standard/filters/standardFilterEliminated";
import { AddStandardModal } from "@/components/standard/modals/AddStandardModal";
import { StandardTable } from "@/components/standard/tables/StandardTable";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";

export const EliminadoTab = () => {
    const stateTab = false;
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({
        filter: { state: stateTab, is_protocol: false },
    });
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standards, getFiltered, loading, count } = useAxiosStandards();

    useEffect(() => {
        getFiltered(filters, page);
    }, [filters, page, changes]);

    console.log(standards, "standards");
    return (
        <div>
            <Card
                title={<TitleCard title="ESTANDARES" />}
                extra={<Space></Space>}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <StandardFilterEliminated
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
