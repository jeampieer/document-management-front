import { PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import Link from "next/link";
import React from "react";

export const AddStandardButton = () => {
    return (
        <div>
            <Link href={"/standard/add"}>
                <Button icon={<PlusOutlined />} type="primary">
                    Agregar
                </Button>
            </Link>
        </div>
    );
};
