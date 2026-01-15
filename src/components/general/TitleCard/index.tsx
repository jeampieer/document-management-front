import { Space } from 'antd';
import React from 'react';

interface Props {
    title: string;
    count?: number;
}

export const TitleCard = ({ title, count }: Props) => {
    return (
        <div>
            <Space>
                <h4 style={{ fontSize: "var(--title)" }}>{ title }</h4>
                <span style={{ color: "var(--gray-color)" }}>{ count }</span>
            </Space>
        </div>
    )
};
