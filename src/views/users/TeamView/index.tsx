import { TitleCard } from "@/components/general/TitleCard";
import { TeamFilter } from "@/components/users/filters/TeamFilter";
import { AddTeamModal } from "@/components/users/modals/AddTeamModal";
import { TeamTable } from "@/components/users/tables/TeamTable";
import { useAxiosTeams } from "@/hooks/users/useAxiosTeams";
import { Card, Space } from "antd";
import React, { useEffect, useState } from "react";

export const TeamView = () => {
  const [filters, setFilters] = useState<{}>({});
  const [page, setPage] = useState(1);
  const [changes, setChanges] = useState(false);

  const { teams, getFiltered, loading, count } = useAxiosTeams();

  useEffect(() => {
    getFiltered(filters, page);
  }, [filters, page, changes]);



  return (
    <div>
      <Card
        title={<TitleCard title="Equipos" />}
        extra={
          <Space>
            <AddTeamModal setChanges={setChanges} />
          </Space>
        }
      >
        <Space direction="vertical" size={16} style={{ width: "100%" }}>
          <div>
            <TeamFilter
              setFilters={setFilters}
              loading={loading}
              setPage={setPage}
              count={count}
            />
          </div>
          <div>
            <TeamTable
              count={count}
              loading={loading}
              page={page}
              setChanges={setChanges}
              setPage={setPage}
              teams={teams}
            />
          </div>
        </Space>
      </Card>
    </div>
  );
};
