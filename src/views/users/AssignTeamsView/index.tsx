import { TitleCard } from "@/components/general/TitleCard";
import { ITeam } from "@/interfaces/users";
import { Card, Space } from "antd";
import styles from "./styles.module.css";
import React, { useEffect, useState } from "react";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { SelectTeam } from "@/components/users/components/SelectTeam";
import { UsersOfSelectedTeamTable } from "@/components/users/components/UsersOfSelectedTeamTable";
import { UsersWithOutTeamTable } from "@/components/users/components/UsersWithOutTeamTable";

export const AssignTeamsView = () => {
    const [filters, setFilters] = useState<{}>({});
    const [page, setPage] = useState(1);
    const [changes, setChanges] = useState(false);

    const { users, getFiltered, loading, count } = useAxiosUsers();

    const [teamSelected, setTeamSelected] = useState<ITeam>();

    useEffect(() => {
        if (!teamSelected) return;
        getFiltered(filters);
    }, [filters, changes]);

    
    

    useEffect(() => {
        if (!teamSelected) return;
        setFilters({
            filter: {
                team: teamSelected.id,
                state: true,
            },
        });
    }, [teamSelected]);

    return (
        <div>
            <Card
                title={<TitleCard title="Asignar equipos" />}
                extra={<Space></Space>}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    <div>
                        <SelectTeam
                            setTeamSelected={setTeamSelected}
                            changes={changes}
                        />
                    </div>
                    <div className={styles.tablesContainer}>
                        <UsersOfSelectedTeamTable
                            loading={loading}
                            users={users}
                            team={teamSelected}
                            setChanges={setChanges}
                            setFilters={setFilters}
                            count={count}
                            page={page}
                            setPage={setPage}
                        />
                        <UsersWithOutTeamTable
                            team={teamSelected}
                            setChanges={setChanges}
                            changes={changes}
                        />
                    </div>
                </Space>
            </Card>
        </div>
    );
};
