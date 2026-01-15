import { StandardTabs } from "@/components/standard/tabs/StandardTabs";
import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import React from "react";

const standards = () => {
    return (
        <div>
            <LeftSliderLayout
                title="ESTANDARES"
                selectedKey="standard"
                submenu="standard"
            >
                <StandardTabs />
            </LeftSliderLayout>
        </div>
    );
};

export default standards;
