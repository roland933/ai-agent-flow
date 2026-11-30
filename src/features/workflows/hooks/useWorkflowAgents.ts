import { useState } from "react";

import type {
  Workflow,
  WorkflowAssignment,
} from "../types/workflow";

import type { CreateWorkflowData } from "../types/workflow";

interface UseWorkflowAgentsProps {
  workflows: Workflow[];
  onUpdateWorkflow: (
    id: number,
    data: CreateWorkflowData
  ) => Promise<void>;
}

interface AssignmentFormData {
  agentId: number;
  instructions: string;
}

export function useWorkflowAgents({
  workflows,
  onUpdateWorkflow,
}: UseWorkflowAgentsProps) {
  const [assignmentModalOpen, setAssignmentModalOpen] = useState(false);

  const [editingAssignment, setEditingAssignment] = useState<{
    workflowId: number;
    assignmentId: number | null;
  } | null>(null);

  const openEditAssignmentModal = (
    workflowId: number,
    assignment: WorkflowAssignment
  ) => {
    setEditingAssignment({
      workflowId,
      assignmentId: assignment.id,
    });

    setAssignmentModalOpen(true);
  };

  const openAddAssignmentModal = (workflowId: number) => {
    setEditingAssignment({
      workflowId,
      assignmentId: null,
    });

    setAssignmentModalOpen(true);
  };

  const handleSaveAssignment = async (data: AssignmentFormData) => {
    if (!editingAssignment) return;

    const workflow = workflows.find(
      (item) => item.id === editingAssignment.workflowId
    );

    if (!workflow) return;

    let assignments = [...workflow.assignments];

    if (editingAssignment.assignmentId === null) {
      assignments.push({
        id: 0,
        agentId: data.agentId,
        agentName: "",
        instructions: data.instructions,
        status: "idle",
        sequence: assignments.length,
      });
    } else {
      assignments = assignments.map((assignment) =>
        assignment.id === editingAssignment.assignmentId
          ? {
              ...assignment,
              agentId: data.agentId,
              instructions: data.instructions,
            }
          : assignment
      );
    }

    const updatedAssignments = assignments.map(
      (assignment, index) => ({
        agentId: assignment.agentId,
        instructions: assignment.instructions,
        sequence: index + 1,
      })
    );

    await onUpdateWorkflow(workflow.id, {
      name: workflow.name,
      description: workflow.description,
      taskTitle: workflow.taskTitle,
      taskDescription: workflow.taskDescription,
      outputName: workflow.name,
      outputDescription: workflow.outputDescription,
      outputFormat: workflow.outputFormat,
      assignments: updatedAssignments,
    });

    setEditingAssignment(null);
  };

  const handleDeleteAgent = async (
    workflowId: number,
    assignmentId: number
  ) => {
    const workflow = workflows.find(
      (item) => item.id === workflowId
    );

    if (!workflow) return;

    const assignments = workflow.assignments
      .filter((assignment) => assignment.id !== assignmentId)
      .map((assignment, index) => ({
        agentId: assignment.agentId,
        instructions: assignment.instructions,
        sequence: index + 1
      }));

    await onUpdateWorkflow(workflow.id, {
      name: workflow.name,
      description: workflow.description,
      taskTitle: workflow.taskTitle,
      taskDescription: workflow.taskDescription,
      outputName: workflow.name,
      outputDescription: workflow.outputDescription,
      outputFormat: workflow.outputFormat,
      assignments,
    });
  };

  return {
    assignmentModalOpen,
    setAssignmentModalOpen,
    editingAssignment,
    setEditingAssignment,
    openEditAssignmentModal,
    openAddAssignmentModal,
    handleSaveAssignment,
    handleDeleteAgent,
  };
}