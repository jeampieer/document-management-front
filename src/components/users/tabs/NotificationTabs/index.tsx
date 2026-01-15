import { Tabs } from "antd";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { StandardTab } from "./StandardTab";
import { TabsProps } from "antd/lib";

export const NotificationsTabs = () => {
    const router = useRouter();
    const { tab } = router.query;
    const { TabPane } = Tabs;
    const [tabs, setTab] = useState("course");

    useEffect(() => {
        if (typeof tab === "string" && tab != "default") setTab(tab);
    }, [tab]);

    const items: TabsProps["items"] = [
        {
            key: "standard",
            label: "ESTANDARES",
            children: <StandardTab />,
        },
    ];

    return (
        <div>
            <Tabs
                tabPosition="top"
                tabBarStyle={{ fontWeight: 600 }}
                tabBarGutter={24}
                size="small"
                destroyInactiveTabPane
                activeKey={tabs}
                onChange={setTab}
                items={items}
            />
        </div>
    );
};
