import { ProtocolTabs } from "@/components/protocols/tabs/ProtocolTabs";
import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import React from "react";

const protocols = () => {
    return (
        <div>
            <LeftSliderLayout
                title="PROTOCOLOS"
                selectedKey="protocols"
                submenu="standard"
            >
                <ProtocolTabs />
            </LeftSliderLayout>
        </div>
    );
};

export default protocols;
