import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { AddProtocolkView } from "@/views/protocols/AddProtocolkView";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const AddProtocol = () => {
    const router = useRouter();
    // const [id, setId] = useState<number | undefined>(undefined);

    // useEffect(() => {
    //     if (typeof router.query.id === "string") {
    //         // setId(parseInt(router.query.id));
    //     }
    // }, [router]);

    return (
        <div>
            <LeftSliderLayout
                title="PROTOCOL'S"
                selectedKey="protocols"
                submenu="standard"
            >
                {<AddProtocolkView />}
            </LeftSliderLayout>
        </div>
    );
};

export default AddProtocol;
