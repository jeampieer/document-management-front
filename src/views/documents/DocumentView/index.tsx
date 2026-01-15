import { DocumentFilter } from "@/components/documents/filters/DocumentFilter";
import { AddDocumentModal } from "@/components/documents/modals/AddDocumentModal";
import { DocumentTable } from "@/components/documents/tables/DocumentTable";
import { TitleCard } from "@/components/general/TitleCard";
import { useAxiosDocuments } from "@/hooks/documents/useAxiosDocuments";
import { useAxiosStandardDocuments } from "@/hooks/standard";
import { Card, Space } from "antd";
import React, { useEffect, useState } from "react";

export const DocumentView = () => {
    const [filters, setFilters] = useState<{}>({});
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { standardDocuments, getFiltered, loading, count } =
        useAxiosStandardDocuments();

    useEffect(() => {
        getFiltered(filters, page);
    }, [filters, page, changes]);

    console.log(standardDocuments[0]?.formatAttachment);

    return (
        <div>
            <Card
                title={<TitleCard title="Documentos" />}
                extra={
                    <Space>
                        <AddDocumentModal setChanges={setChanges} />
                    </Space>
                }
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <DocumentFilter
                            setFilters={setFilters}
                            loading={loading}
                            setPage={setPage}
                            count={count}
                        />
                    </div>
                    <div>
                        <DocumentTable
                            count={count}
                            loading={loading}
                            page={page}
                            setChanges={setChanges}
                            setPage={setPage}
                            documents={standardDocuments}
                        />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
