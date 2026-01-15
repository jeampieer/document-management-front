import useWindowSize from "@/hooks/utils/useWindowSize";
import { IStandard } from "@/interfaces/standard";
import { Table } from "antd";
import { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import moment from "moment";
import React from "react";

interface Props {
    standards: IStandard[];
    loading: boolean;
    // page: number;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    count: number;
    // setPage: React.Dispatch<React.SetStateAction<number>>;
}

const calculateRemainingDays = (expirationDate: string) => {
    const today = moment();
    const expiration = moment(expirationDate);
    return expiration.diff(today, "days");
};

const getColorByDaysRemaining = (daysRemaining: number) => {
    if (daysRemaining < 0) {
        return "red";
    } else if (daysRemaining === 0) {
        return "red";
    } else if (daysRemaining <= 5) {
        return "orange";
    } else if (daysRemaining < 15) {
        return "#E1EB16";
    } else {
        return "green";
    }
};

export const StandardNotificationTable = ({
    count,
    loading,
    // page,
    standards,
    setChanges,
}: // setPage,
Props) => {
    const { width } = useWindowSize();

    const columns: ColumnsType<IStandard> = [
        {
            key: "userFullName",
            dataIndex: "userFullName",
            title: "Conductor",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
        {
            key: "userDni",
            dataIndex: "userDni",
            title: "DNI",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
        {
            key: "endDatetime",
            dataIndex: "endDatetime",
            defaultSortOrder: "ascend",
            sorter: (a, b) =>
                (dayjs(a.endDatetime).format("YYYY-MM-DD") || "").localeCompare(
                    dayjs(b.endDatetime).format("YYYY-MM-DD") || ""
                ),
            title: "Fecha de Vencimiento",
            render(value, record, index) {
                return (
                    <div>{value ? dayjs(value).format("YYYY-MM-DD") : ""}</div>
                );
            },
        },
        {
            key: "endDatetime",
            dataIndex: "endDatetime",
            title: "Días Restantes",
            render(value, record, index) {
                const daysRemaining = calculateRemainingDays(value);
                const color = getColorByDaysRemaining(daysRemaining);
                return (
                    <div style={{ color: color, fontWeight: "bold" }}>
                        {value ? `${daysRemaining} días` : ""}
                    </div>
                );
            },
        },
    ];

    return (
        <div style={{ overflow: "auto" }}>
            <Table
                dataSource={standards}
                columns={columns}
                loading={loading}
                size={"small"}
                pagination={false}
                // pagination={{
                //   defaultPageSize: 10,
                //   total: count,
                //   showSizeChanger: false,
                //   current: page,
                // }}
                scroll={{ x: true }}
                // onChange={({ current = 1 }) => {
                //   setPage(current);
                // }}
            />
        </div>
    );
};
