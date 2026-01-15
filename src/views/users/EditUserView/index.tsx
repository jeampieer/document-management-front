import { ViewHeader } from "@/components/general/ViewHeader";
import { EditUserHeaderSkeleton } from "@/components/users/EditFull/EditUserHeader";
import { EditUserTabs } from "@/components/users/EditFull/EditUserTabs";
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import React, { useEffect, useState } from "react";

interface EditUserViewProps {
  id?: number;
}

export const EditFullUserView = ({ id }: EditUserViewProps) => {
  const { users, getFiltered: getUsers, edit } = useAxiosUsers();
  const { areas, getFiltered: getAreas } = useAxiosAreas();

  const [changes, setChanges] = useState(false);

  useEffect(() => {
    if (id) getUsers({ filter: { id: id } }, 1);
  }, [id, changes]);

  return (
    <div>
      <ViewHeader title="Editar usuario" />
      {users[0] ? (
        <EditUserTabs
          user={users[0]}
          areas={areas}
          edit={edit}
          getOne={getUsers}
          setChanges={setChanges}
        />
      ) : (
        <EditUserHeaderSkeleton />
      )}
    </div>
  );
};
