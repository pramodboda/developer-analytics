import { baseAPI } from "./base";
import type { Goal, GoalFormData } from "../../types/goal.types";

export const getGoals = async (): Promise<Goal[]> => {
  const response = await baseAPI.get("/goals/get_all_goals");
  return response.data.data as Goal[];
};

export const addGoal = async (payload: GoalFormData) => {
  const response = await baseAPI.post("/goals/insert_goal", payload);
  return response.data.data as Goal;
};

export const removeGoal = async (id: string) => {
  await baseAPI.delete(`/goals/${id}`);
};

export const updateGoalOrder = async (orderedIds: string[]) => {
  await baseAPI.patch("/goals/reorder", { orderedIds });
};
