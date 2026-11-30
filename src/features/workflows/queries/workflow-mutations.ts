import { mutationOptions } from "@tanstack/react-query";
import { createWorkflow, deleteWorkflow,updateWorkflow } from "../api/workflow-api";
import type { UpdateWorkflowMutationParams } from "../types/workflow-api";

export const workflowMutations = {
  create: () =>
    mutationOptions({
      mutationFn: createWorkflow,
    }),
  delete: () =>
    mutationOptions({
      mutationFn: deleteWorkflow,
    }),
 update: () =>
  mutationOptions({
    mutationFn: ({ id, data }: UpdateWorkflowMutationParams) =>
      updateWorkflow(id, data),
  }),
};

