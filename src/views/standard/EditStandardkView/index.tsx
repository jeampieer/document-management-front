import { TitleCard } from "@/components/general/TitleCard";
import { BackToStandardPageButton } from "@/components/standard/buttons/BackToStandardPageButton";
import { EditStandardForm } from "@/components/standard/forms/EditStandardForm";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";
import { Card, Space } from "antd";
import React, { useEffect, useState } from "react";

interface Props {
    id: number;
}

export const EditStandardkView = ({ id }: Props) => {
    const [filters, setFilters] = useState<{}>({});
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standards, getFiltered, loading, count } = useAxiosStandards();

    useEffect(() => {
        getFiltered({ filter: { pk: id } }, page);
    }, [page, changes, id]);

    return (
        <div>
            <Card
                title={
                    <TitleCard
                        title={`${
                            standards[0]
                                ? standards[0]?.standardListModel?.name.toUpperCase()
                                : ""
                        }`}
                    />
                }
                extra={
                    <Space>
                        {/* <EditGeneralStandardModal
                            setChanges={setChanges}
                            id={id}
                            record={standards.length > 0 ? standards[0] : undefined}
                        /> */}
                        <BackToStandardPageButton standard={standards[0]} />
                    </Space>
                }
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <EditStandardForm id={id} />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
