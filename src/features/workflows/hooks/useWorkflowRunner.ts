import { useState } from "react";

import type { Workflow } from "../types/workflow";
import { runWorkflow } from "../api/workflow-api";
import { useWorkflowStatus } from "./useWorkflowStatus";

export function useWorkflowRunner() {
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const [activeWorkflowId, setActiveWorkflowId] = useState<number | null>(null);
  const {
    data: execution,
    isLoading: isPolling,
    isError,
    error,
  } = useWorkflowStatus(activeTaskId);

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
    execution,
    isPolling,
    isError,
    error,
  };
}