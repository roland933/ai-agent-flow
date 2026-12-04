import { useState } from "react";
import { useQueries } from "@tanstack/react-query";

import type { Workflow } from "../types/workflow";
import type { WorkflowExecutionApi } from "../types/workflow-api";

import { runWorkflow, getWorkflowStatus } from "../api/workflow-api";
import { useWorkflowStatus } from "./useWorkflowStatus";

export function useWorkflowRunner(workflows: Workflow[]) {
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const [activeWorkflowId, setActiveWorkflowId] = useState<number | null>(null);

  // Load previous executions for every workflow.
  const previousExecutions = useQueries({
    queries: workflows
      .filter((workflow) => workflow.lastRunId !== null)
      .map((workflow) => ({
        queryKey: ["workflow-status", workflow.lastRunId],
        queryFn: () => getWorkflowStatus(workflow.lastRunId!),
        refetchInterval: (query) => {
          const status = query.state.data?.status;

          return status === "in_progress" ? 2000 : false;
        },
      })),
  });

  // Poll the currently running workflow.
  const {
    data: activeExecution,
    isLoading: isPolling,
    isError,
    error,
  } = useWorkflowStatus(activeTaskId);

  const executions: Record<number, WorkflowExecutionApi> = {};

  workflows.forEach((workflow) => {
    const index = workflows
      .filter((item) => item.lastRunId != null)
      .findIndex((item) => item.id === workflow.id);

    if (index !== -1 && previousExecutions[index]?.data) {
      executions[workflow.id] = previousExecutions[index].data;
    }
  });

  if (activeWorkflowId !== null && activeExecution) {
    executions[activeWorkflowId] = activeExecution;
  }

  const handleRun = async (workflow: Workflow) => {
    if (
      workflow.taskStatus === "running" ||
      workflow.assignments.length === 0 ||
      activeTaskId !== null
    ) {
      return;
    }

    try {
      setActiveWorkflowId(workflow.id);

      const response = await runWorkflow(workflow.id);

      setActiveTaskId(response.task_id);
    } catch (error) {
      console.error("Failed to start workflow:", error);
    }
  };

  return {
    handleRun,
    activeTaskId,
    activeWorkflowId,
    executions,
    isPolling,
    isError,
    error,
  };
}