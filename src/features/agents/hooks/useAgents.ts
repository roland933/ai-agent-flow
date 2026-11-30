import { useQuery } from "@tanstack/react-query";
import { agentQueries } from "../queries/agent-queries";

export function useAgents() {
  return useQuery(agentQueries.all());
}