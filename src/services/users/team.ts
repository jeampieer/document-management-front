import { ITeam, ITeamDB } from "@/interfaces/users";
import { TeamFormatter } from "@/utils/formatters/users";
import axios from "axios";

const path = "/users/team/";

export const createTeam = async (
  data: Partial<ITeamDB> | FormData | Partial<ITeamDB>[]
) => {
  try {
    const response = await axios.post(`${path}`, data);
    return response;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const filterTeams = async (body = {}, page?: number) => {
  try {
    const response = await axios.post(
      `${path}filters/${page ? `?page=${page}` : ``}`,
      body
    );
    const { data } = response.data;
    const count: number = response.data.count;
    const teams: ITeam[] = data.map((u: ITeamDB, index: number) =>
      TeamFormatter.fromDB(u, index)
    );
    const { status } = response;
    return { teams, count, status };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const editTeam = async (
  id: number,
  data: Partial<ITeamDB> | FormData
) => {
  try {
    const response = await axios.put(`${path}${id}/`, data);
    return response;
  } catch (error) {
    return Promise.reject(error);
  }
};
