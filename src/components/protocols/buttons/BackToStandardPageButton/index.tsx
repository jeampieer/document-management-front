import useWindowSize from "@/hooks/utils/useWindowSize";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button } from "antd";
import Link from "next/link";
import React from "react";

export const BackToStandardPageButton = () => {
    const { width } = useWindowSize();

    return (
        <div>
            <Link href={"/protocols"}>
                <Button icon={<ArrowLeftOutlined />} type="primary">
                    {width > 768 && "Volver"}
                </Button>
            </Link>
        </div>
    );
};
