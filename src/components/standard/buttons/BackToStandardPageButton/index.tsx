import useWindowSize from "@/hooks/utils/useWindowSize";
import { IStandard } from "@/interfaces/standard";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button } from "antd";
import Link from "next/link";
import React from "react";

interface Props {
    standard: IStandard;
}

export const BackToStandardPageButton = ({ standard }: Props) => {
    const { width } = useWindowSize();

    return (
        <div>
            <Link href={standard?.isProtocol ? "/protocols/" : "/standard"}>
                <Button icon={<ArrowLeftOutlined />} type="primary">
                    {width > 768 && "Volver"}
                </Button>
            </Link>
        </div>
    );
};
