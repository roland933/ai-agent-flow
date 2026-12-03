import { apiClient } from "@/api/client";
import type { AgentApi, AgentTypeApi,AgentCreateRequest } from "../types/agent-api";
import { agentEndpoints } from "./endpoints";

export async function getAgents(): Promise<AgentApi[]> {
  return apiClient<AgentApi[]>(agentEndpoints.all);
}


export async function getAgentTypes(): Promise<AgentTypeApi[]> {
  return apiClient<AgentTypeApi[]>("/agent-types/");
}


export async function createAgent(
  data: AgentCreateRequest,
): Promise<AgentApi> {
  return apiClient<AgentApi>(agentEndpoints.create, {
    method: "POST",
    body: data,
  });
}