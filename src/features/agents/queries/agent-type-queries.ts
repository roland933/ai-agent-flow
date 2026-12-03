import { queryOptions } from "@tanstack/react-query";
import { getAgentTypes } from "../api/agent-api";

export const agentTypeQueries = {
  all: () =>
    queryOptions({
      queryKey: ["agent-types"],
      queryFn: async () => {
        const data = await getAgentTypes();
        return data.filter((agentType) => agentType.is_active);
      },
    }),
};