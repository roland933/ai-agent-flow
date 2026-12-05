
import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { getWorkflowStatus } from "../api/workflow-api";

export function useWorkflowStatus(taskId: number | null) {
  const previousStatus = useRef<{
    taskId: number;
    status: string;
  } | null>(null);

  const query = useQuery({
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

  useEffect(() => {
    const status = query.data?.status;

    if (taskId === null || !status) return;

    const previous = previousStatus.current;

    if (
      previous?.taskId === taskId &&
      previous.status === status
    ) {
      return;
    }

    previousStatus.current = {
      taskId,
      status,
    };

    switch (status) {
      case "in_progress":
        toast.info("Workflow is running...");
        break;

      case "completed":
        toast.success("Workflow completed successfully!");
        break;

      case "failed":
        toast.error("Workflow failed.");
        break;
    }
  }, [taskId, query.data?.status]);

  return query;
}
