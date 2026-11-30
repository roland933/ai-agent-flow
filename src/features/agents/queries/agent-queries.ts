import { queryOptions } from "@tanstack/react-query";
import { getAgents } from "../api/agent-api";
import { mapWorkflowAgents } from "../utils/agent-adapter";

export const agentQueries = {
  all: () =>
    queryOptions({
      queryKey: ["agents"],
      queryFn: async () => {
        const data = await getAgents();
        return mapWorkflowAgents(data);
      },
    }),
};