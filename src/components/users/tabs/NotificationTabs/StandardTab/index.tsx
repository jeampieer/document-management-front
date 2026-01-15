import { TitleCard } from "@/components/general/TitleCard";
import { StandardNotificationTable } from "@/components/users/tables/StandardNotificationTable";
import { AuthContext } from "@/context/auth";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useContext, useEffect, useState } from "react";

export const StandardTab = () => {
    const { user } = useContext(AuthContext);
    const [filters, setFilters] = useState<{}>({});
    // const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standards, getFiltered, loading, count } = useAxiosStandards();

    useEffect(() => {
        // if (user?.role === "ADMIN" || user?.role === "ADMIN_EMPRESA") {
        //     setFilters({});
        // } else {
        //     setFilters({ filter: { company: user?.company } });
        // }
    }, [user]);

    useEffect(() => {
        if (
            (user?.role === "ADMIN" || user?.role === "COORDINADOR") &&
            filters
        ) {
            getFiltered(filters);
        }
    }, [filters, changes]);

    return (
        <div>
            <Card title={<TitleCard title="ESTANDARES" />}>
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <StandardNotificationTable
                            count={count}
                            loading={loading}
                            // page={page}
                            setChanges={setChanges}
                            // setPage={setPage}
                            standards={standards}
                        />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
