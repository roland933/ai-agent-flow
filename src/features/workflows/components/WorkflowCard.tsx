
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

  const workflowStatus =  execution?.status === "in_progress" ? "running" : execution?.status ?? workflow.taskStatus;

  const isWorkflowRunning = execution?.status === "in_progress";


  return (


  <article className="overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-sm text-card-foreground shadow-lg shadow-black/10">
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <button
          onClick={() => onToggle(workflow.id)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <GitBranch size={19} />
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
            className={`ml-2 shrink-0 text-muted-foreground transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        <div className="flex items-center gap-2">
            <div className="border-r border-[#303444]/50  mr-5 py-5 px-5">
             <WorkflowStatusBadge status={workflowStatus} />
          </div>

          <button
            onClick={() => onRun(workflow)}
            disabled={isWorkflowRunning || workflow.assignments.length === 0}
            title="Run workflow"
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
          >
            {isWorkflowRunning ? <Lock size={14} /> : <Play size={14} />}
            {isWorkflowRunning ? "Running..." : "Run"}
          </button>

          <button
            onClick={() => onEdit(workflow)}
            disabled={isWorkflowRunning}
            title="Edit workflow"
            className="cursor-pointer rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDuplicate(workflow)}
            disabled={isWorkflowRunning}
            title="Duplicate workflow"
            className="cursor-pointer rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Copy size={16} />
          </button>

          <button
            onClick={() => onDelete(workflow.id)}
            disabled={isWorkflowRunning}
            title="Delete workflow"
            className="hover:cursor-pointer rounded-lg p-2 text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:opacity-30"
          >
            <Trash2 size={16} />
          </button>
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
              <Lock size={13} />
              Workflow is running. Editing is disabled.
            </div>
          )}
        </div>
      )}
    </article>
  );
}
