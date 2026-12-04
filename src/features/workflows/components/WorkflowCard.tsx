
import {
  Copy,
  GitBranch,
  Lock,
  Pencil,
  Play,
  Trash2,
  ChevronDown,
} from "lucide-react";

import type { Workflow } from "../types/workflow";
import {
  WorkflowStatusBadge,
  WorkflowAgentSequence,
  WorkflowTaskSection,
} from ".";
import type { WorkflowExecutionApi } from "../types/workflow-api";
import WorkshopActionButton from "@/components/common/ui/WorkshopActionButton";

interface WorkflowCardProps {
  workflow: Workflow;
  isExpanded: boolean;
  maxAgents: number;
  execution: WorkflowExecutionApi | null;
  onToggle: (workflowId: number) => void;
  onRun: (workflow: Workflow) => void;
  onEdit: (workflow: Workflow) => void;
  onDuplicate: (workflow: Workflow) => void;
  onDelete: (workflowId: number) => void;
  onEditAgent: (
    workflowId: number,
    assignment: Workflow["assignments"][number]
  ) => void;
  onDeleteAgent: (workflowId: number, assignmentId: number) => void;
  onAddAgent: (workflowId: number) => void;
}

export default function WorkflowCard({
  workflow,
  isExpanded,
  maxAgents,
  execution,
  onToggle,
  onRun,
  onEdit,
  onDuplicate,
  onDelete,
  onEditAgent,
  onDeleteAgent,
  onAddAgent,
}: WorkflowCardProps) {

  const workflowStatus = execution?.status === "in_progress" ? "running" : execution?.status ?? workflow.taskStatus;

  const isWorkflowRunning = execution?.status === "in_progress";

  const isDelivered = execution?.status === "completed";


  return (


    <article className="overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-sm text-card-foreground shadow-lg shadow-black/10">
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <button
          onClick={() => onToggle(workflow.id)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
            <img
              src="/images/icons/workshop-operation.png"
              alt="Workshop Operation"
              className="h-12 w-12 object-contain"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-foreground">
              {workflow.name}
            </h3>
            <p className="mt-1 truncate text-sm text-muted-foreground">
              {workflow.description}
            </p>
          </div>

          <ChevronDown
            size={18}
            className={`ml-2 shrink-0 text-muted-foreground transition-transform ${isExpanded ? "rotate-180" : ""
              }`}
          />
        </button>

        <div className="flex items-center gap-2">
          <div className="border-r border-[#303444]/50  mr-5 py-5 px-5">
            <WorkflowStatusBadge status={workflowStatus} />
          </div>

          <button
            onClick={() => onRun(workflow)}
            disabled={isWorkflowRunning || workflow.assignments.length === 0 || isDelivered}
            title="Start Production"
            aria-label="Start Production"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center transition-all hover:scale-105 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:grayscale-100"
          >
            {isWorkflowRunning ? (
              <img
                src="/images/icons/lock-production.png"
                alt=""
                className="h-9 w-9 object-contain"
              />
            ) : (
              <img
                src="/images/icons/start-production.png"
                alt=""
                className="h-9 w-9 object-contain"
              />
            )}
          </button>

          <WorkshopActionButton
            icon="/images/icons/edit.png"
            label="Edit workflow"
            onClick={() => onEdit(workflow)}
            disabled={isWorkflowRunning || isDelivered}
            size="h-10 w-10"
            iconSize="h-8 w-8"

          />

          <WorkshopActionButton
            icon="/images/icons/duplicate.png"
            label="Duplicate workflow"
            onClick={() => onDuplicate(workflow)}
            disabled={isWorkflowRunning}
            size="h-10 w-10"
             iconSize="h-8 w-8"
          />

          <WorkshopActionButton
            icon="/images/icons/delete.png"
            label="Delete workflow"
            onClick={() => onDelete(workflow.id)}
            variant="danger"
            disabled={isWorkflowRunning}
            size="h-10 w-10"
             iconSize="h-8 w-8"
          />


        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-border p-5">
          <WorkflowTaskSection title={workflow.taskTitle} />

          <WorkflowAgentSequence
            execution={execution}
            workflowId={workflow.id}
            assignments={workflow.assignments}
            isRunning={isWorkflowRunning}
            maxAgents={maxAgents}
            onEditAgent={onEditAgent}
            onDeleteAgent={onDeleteAgent}
            onAddAgent={onAddAgent}
          />

          {isWorkflowRunning && (
            <div className="mt-3 flex items-center gap-2 text-xs text-primary">
             <img
                src="/images/icons/lock-production.png"
                alt=""
                className="h-9 w-9 object-contain"
              />
              Workflow is running. Editing is disabled.
            </div>
          )}
        </div>
      )}
    </article>
  );
}
