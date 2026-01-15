import { Radio, RadioChangeEvent, Select, Space } from "antd";
import React, { useEffect } from "react";
import styles from "./styles.module.css";
import { ITeam } from "@/interfaces/users";
import { useAxiosTeams } from "@/hooks/users/useAxiosTeams";

interface Props {
    setTeamSelected: React.Dispatch<React.SetStateAction<ITeam | undefined>>;
    changes: boolean;
}

export const SelectTeam = ({ setTeamSelected, changes }: Props) => {
    const { teams, getFiltered, loading } = useAxiosTeams();

    useEffect(() => {
        getFiltered({ filter: { state: true } });
    }, []);

    return (
        <div>
            <Space direction="vertical" style={{ width: "100%" }}>
                <span style={{ fontWeight: "600" }}>Equipos</span>
                <Select
                    style={{ width: "100%" }}
                    placeholder="Seleccione un equipo"
                    showSearch
                    loading={loading}
                    optionFilterProp="children"
                    onChange={(e, option) => {
                        //@ts-ignore
                        const { data } = option;
                        setTeamSelected(data);
                    }}
                    filterOption={(input, option: any) =>
                        option.children
                            .toLowerCase()
                            .includes(input.toLowerCase())
                    }
                >
                    {teams.map((i) => (
                        <Select.Option key={i.id} value={i.id} data={i}>
                            {`${i.name}`}
                        </Select.Option>
                    ))}
                </Select>
            </Space>
        </div>
    );
};
