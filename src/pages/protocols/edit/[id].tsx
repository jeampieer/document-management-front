import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { EditProtocolkView } from "@/views/protocols/EditProtocolkView";
import { EditStandardkView } from "@/views/standard/EditStandardkView";
import { Skeleton } from "antd";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const EditProtocol = () => {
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
                title="PROTOCOLOS"
                selectedKey="protocols"
                submenu="standard"
            >
                {id ? <EditProtocolkView id={id} /> : <Skeleton active />}
            </LeftSliderLayout>
        </div>
    );
};

export default EditProtocol;
