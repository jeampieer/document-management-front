import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { AddStandardkView } from "@/views/standard/AddStandardkView";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const AddStandard = () => {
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
                title="STANDARS'S"
                selectedKey="standard"
                submenu="standard"
            >
                {<AddStandardkView />}
            </LeftSliderLayout>
        </div>
    );
};

export default AddStandard;
