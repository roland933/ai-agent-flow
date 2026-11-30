
import type { Dispatch, SetStateAction } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { CreateWorkflowData, Workflow } from "../types/workflow";

import type { WorkflowTemplateCreateRequest, WorkflowTemplateUpdateRequest } from "../types/workflow-api";

import { workflowMutations } from "../queries/workflow-mutations";
import { toast } from "sonner";

interface UseWorkflowActionsProps {
  setWorkflows: Dispatch<SetStateAction<Workflow[]>>;
  setExpandedIds: Dispatch<SetStateAction<number[]>>;
  setCurrentPage: (page: number) => void;
}

export function useWorkflowActions({
  setWorkflows,
  setExpandedIds,
  setCurrentPage,
}: UseWorkflowActionsProps) {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    ...workflowMutations.create(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["workflows"],
      });
    },
  });

  const deleteMutation = useMutation({
    ...workflowMutations.delete(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["workflows"],
      });
    },
  });

  const updateMutation = useMutation({
    ...workflowMutations.update(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["workflows"],
      });
    },
  });

  const handleCreateWorkflow = async (data: CreateWorkflowData) => {
    const payload: WorkflowTemplateCreateRequest = {
      name: data.name,
      description: data.description || null,
      task_title: data.taskTitle,
      task_description: data.taskDescription || null,
      output_name: data.outputName,
      output_description: data.outputDescription || null,
      output_format: data.outputFormat,
      assignments: data.assignments.map((assignment) => ({
        agent_id: assignment.agentId,
        instructions: assignment.instructions.trim() || null,
        sequence: assignment.sequence,
      })),
    };

    try {
      const created = await createMutation.mutateAsync(payload);

      toast.success("Workflow created successfully");

      setCurrentPage(1);
      setExpandedIds((current) => [created.id, ...current]);

      return created;
    } catch (error) {
      toast.error("Failed to create workflow", {
        description: "Please check your data and try again.",
      });

      throw error;
    }
  };


  const handleUpdateWorkflow = async (
    id: number,
    data: CreateWorkflowData,
  ) => {
    const payload: WorkflowTemplateUpdateRequest = {
      name: data.name,
      description: data.description || null,
      task_title: data.taskTitle,
      task_description: data.taskDescription || null,
      output_name: data.outputName,
      output_description: data.outputDescription || null,
      output_format: data.outputFormat,
      assignments: data.assignments.map((assignment) => ({
        agent_id: assignment.agentId,
        instructions: assignment.instructions.trim() || null,
        sequence: assignment.sequence,
      })),
    };
    try {
      await updateMutation.mutateAsync({ id, data: payload });
      toast.success("Workflow updated successfully");
    } catch (error) {
      toast.error("Failed to update workflow", {
        description: "Please check your data and try again.",
      });
    }
  };

 const handleDuplicate = async (workflow: Workflow) => {
  const newName = `${workflow.name} (Copy)`;

  const payload: WorkflowTemplateCreateRequest = {
    name: newName,
    description: workflow.description || null,
    task_title: workflow.taskTitle,
    task_description: workflow.taskDescription || null,
    output_name: newName,
    output_description: workflow.outputDescription || null,
    output_format: workflow.outputFormat,
    assignments: [...workflow.assignments]
      .sort((a, b) => a.sequence - b.sequence)
      .map((assignment) => ({
        agent_id: assignment.agentId,
        instructions: assignment.instructions.trim() || null,
        sequence: assignment.sequence,
      })),
  };

  try {
    const duplicated = await createMutation.mutateAsync(payload);

    toast.success("Workflow duplicated successfully");

    setExpandedIds((current) => [duplicated.id, ...current]);

    return duplicated;
  } catch {
    toast.error("Failed to duplicate workflow");
  }
};

  const handleDelete = async (id: number) => {
    try {
      await deleteMutation.mutateAsync(id);

      toast.success("Workflow deleted successfully");
      setExpandedIds((current) =>
        current.filter((item) => item !== id)
      );
    } catch (error) {
      toast.error("Failed to delete workflow");
    }
  };



  return {
    handleCreateWorkflow,
    handleDuplicate,
    handleDelete,
    handleUpdateWorkflow,
    isUpdating: updateMutation.isPending,
    updateError: updateMutation.error,
    isCreating: createMutation.isPending,
    createError: createMutation.error,
  };
}
