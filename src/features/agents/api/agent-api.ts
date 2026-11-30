import { apiClient } from "@/api/client";
import type { AgentApi } from "../types/agent-api";
import { agentEndpoints } from "./endpoints";

export async function getAgents(): Promise<AgentApi[]> {
  return apiClient<AgentApi[]>(agentEndpoints.all);
}