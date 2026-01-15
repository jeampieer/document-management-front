import { TitleCard } from "@/components/general/TitleCard";
import { AddStandardButton } from "@/components/standard/buttons/AddStandardButton";
import { StandardFilter } from "@/components/standard/filters/StandardFilter";
import { AddStandardModal } from "@/components/standard/modals/AddStandardModal";
import { StandardTable } from "@/components/standard/tables/StandardTable";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";

export const AceptadoTab = () => {
    const statusTab = "ACEPTADO";
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({});
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standards, getFiltered, loading, count } = useAxiosStandards();

    useEffect(() => {
        if (user?.role) {
            const filtersToAdmin = {
                filter: { state: true, is_protocol: false },
            };
            const filtersToStaff = {
                filter: {
                    state: true,
                    standardProcess_standard__status: statusTab,
                    user: user.team === 1 ? user.id : undefined,
                    is_protocol: false,
                },
                exclude: {
                    status__in: ["FINALIZADO", "RECHAZADO"],
                },
            };
            const SwitchFilters: any = {
                ADMIN: filtersToAdmin,
                COORDINADOR: filtersToAdmin,
                STAFF: filtersToStaff,
            };

            setFilters(SwitchFilters[user?.role]);
        }
    }, [user]);

    useEffect(() => {
        if (Object.keys(filters).length !== 0) {
            getFiltered(filters, page);
        }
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
