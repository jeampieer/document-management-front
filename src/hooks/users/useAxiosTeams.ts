import { message } from "antd";
import { useState } from "react";
import { ITeam, ITeamDB } from "../../interfaces/users";
import { createTeam, editTeam, filterTeams } from "../../services/users";
import { TeamFormatter } from "../../utils/formatters/users";
import { transformKeys } from "@/utils/objects";

export const useAxiosTeams = () => {
  const [loading, setLoading] = useState(false);
  const [teams, setTeams] = useState<ITeam[]>([]);
  const [count, setCount] = useState(0);

  const create = async (
    body: Partial<ITeamDB> | FormData | Partial<ITeamDB>[]
  ) => {
    try {
      const data = await createTeam(body);
      const status: number = data.status;
      const newTeam: ITeam = TeamFormatter.fromDB(data.data.data);
      return { status, newTeam };
    } catch (error: any) {
      console.log(error);
      let fieldsErrors = [];
      const errors = transformKeys(error?.response?.data?.data);
      for (const key in errors) {
        if (Object.prototype.hasOwnProperty.call(errors, key)) {
          fieldsErrors.push({ name: key, errors: [errors[key]] });
        }
      }
      message.error("Error al crear, revise los campos");
      return { status: error?.response?.status || 400, fieldsErrors };
    }
  };

  const getFiltered = async (filters = {}, page?: number) => {
    setLoading(true);
    try {
      const data = await filterTeams(filters, page);
      if (data.teams) {
        setTeams(data.teams);
        setCount(data.count || 0);
        setLoading(false);
      }
      return { status: data.status };
    } catch (error: any) {
      console.log(error);
      setLoading(false);
      message.error("No se pudo obtener los equipos");
      return { status: error?.response?.status || 400 };
    }
  };

  const edit = async (id: number, body: Partial<ITeamDB> | FormData) => {
    try {
      const data = await editTeam(id, body);
      const status: number = data.status;
      const editedTeam: ITeam = TeamFormatter.fromDB(data.data.data);
      return { status, editedTeam };
    } catch (error: any) {
      console.log(error);
      let fieldsErrors = [];
      console.log("errors", error?.response?.data?.data);
      const errors = transformKeys(error?.response?.data?.data);
      for (const key in errors) {
        if (Object.prototype.hasOwnProperty.call(errors, key)) {
          fieldsErrors.push({ name: key, errors: [errors[key]] });
        }
      }
      message.error("Error al editar, revise los campos");
      return { status: error?.response?.status || 400, fieldsErrors };
    }
  };

  return {
    teams,
    loading,
    count,
    create,
    getFiltered,
    edit,
  };
};
