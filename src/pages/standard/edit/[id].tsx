import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { EditStandardkView } from "@/views/standard/EditStandardkView";
import { Skeleton } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const EditStandard = () => {
    const router = useRouter();
    const [id, setId] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (typeof router.query.id === "string") {
            setId(parseInt(router.query.id));
        }
    }, [router]);

    return (
        <div>
            <LeftSliderLayout
                title="ESTANDARES"
                selectedKey="standard"
                submenu="standard"
            >
                {id ? <EditStandardkView id={id} /> : <Skeleton active />}
            </LeftSliderLayout>
        </div>
    );
};

export default EditStandard;
