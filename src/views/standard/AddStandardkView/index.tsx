import { TitleCard } from "@/components/general/TitleCard";
import { BackToStandardPageButton } from "@/components/standard/buttons/BackToStandardPageButton";
import { AddStandardForm } from "@/components/standard/forms/AddStandardForm";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useEffect, useState } from "react";

// interface Props {
//     userId: number;
// }

export const AddStandardkView = () => {
    const [filters, setFilters] = useState<{}>({});
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standards, getFiltered, loading, count } = useAxiosStandards();

    /* useEffect(() => {
        getFiltered(filters, page);
    }, [ filters, page, changes ]); */

    return (
        <div>
            <Card
                title={<TitleCard title="Nuevo ESTÁNDAR" />}
                extra={
                    <Space>
                        <BackToStandardPageButton standard={standards[0]} />
                    </Space>
                }
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <AddStandardForm />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
