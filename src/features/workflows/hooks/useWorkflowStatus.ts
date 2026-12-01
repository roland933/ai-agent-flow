import { useQuery } from "@tanstack/react-query";

import { getWorkflowStatus } from "../api/workflow-api";

export function useWorkflowStatus(taskId: number | null) {
  return useQuery({
    queryKey: ["workflow-status", taskId],

    queryFn: () => {
      if (taskId === null) {
        throw new Error("Task ID is required");
      }

      return getWorkflowStatus(taskId);
    },

    enabled: taskId !== null,

    refetchInterval: (query) => {
      const status = query.state.data?.status;

      if (status === "completed" || status === "failed") {
        return false;
      }

      return 2000;
    },
  });
}