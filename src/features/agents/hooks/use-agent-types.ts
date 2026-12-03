import { useQuery } from "@tanstack/react-query";
import { agentTypeQueries } from "../queries/agent-type-queries";

export function useAgentTypes() {
  return useQuery(agentTypeQueries.all());
}