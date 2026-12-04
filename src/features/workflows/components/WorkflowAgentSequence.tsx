
import { useState } from "react";
import { Plus } from "lucide-react";

import type { WorkflowAssignment } from "../types/workflow";
import { default as WorkflowStatusBadge } from "./WorkflowStatusBadge";
import type { WorkflowExecutionApi } from "../types/workflow-api";
import { AgentOutputPreviewDialog } from "@/features/tasks/components/AgentOutputPreviewDialog";
import WorkshopActionButton from "@/components/common/ui/WorkshopActionButton";
import { getWorkerAvatar } from "@/features/agents/pages/AgentsPage";
import { useAgents } from "@/features/agents/hooks/useAgents";

interface WorkflowAgentSequenceProps {
  workflowId: number;
  assignments: WorkflowAssignment[];
  isRunning: boolean;
  execution: WorkflowExecutionApi | null;
  maxAgents: number;
  onEditAgent: (
    workflowId: number,
    assignment: WorkflowAssignment
  ) => void;
  onDeleteAgent: (workflowId: number, assignmentId: number) => void;
  onAddAgent: (workflowId: number) => void;
}



export default function WorkflowAgentSequence({
  workflowId,
  assignments,
  isRunning,
  maxAgents,
  execution,
  onEditAgent,
  onDeleteAgent,
  onAddAgent,
}: WorkflowAgentSequenceProps) {
  const [selectedOutput, setSelectedOutput] = useState<{
    agentName: string;
    output: string;
  } | null>(null);

  const { data: agents } = useAgents();

  const getAgentCardStyle = (status: string) => {
  switch (status) {
    case "running":
    case "in_progress":
      return "border-blue-500/50 bg-blue-500/5";

    case "delivered":
    case "completed":
      return "border-emerald-500/50 bg-emerald-500/5";

    case "failed":
      return "border-red-500/50 bg-red-500/5";

    default:
      return "border-border bg-card";
  }
};

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Production Line
        </h4>

        <span className="text-xs text-muted-foreground">
          {assignments.length} / {maxAgents} workers
        </span>
      </div>

      <div className="flex items-stretch gap-3 overflow-x-auto pb-3">
        {assignments.map((assignment, index) => {
       const result = execution?.results.find(
  (item) => item.agent_id === assignment.agentId
);



          const agentStatus =
            result?.status === "in_progress"
              ? "running"
              : result?.status ?? assignment.status;

          const output = result?.output?.result;
          const avatar = getWorkerAvatar(assignment.agentName);

          const agentType = agents?.find(agent => agent.agentTypeId == assignment.agentId)?.type ?? "Worker"

          return (
            <div
              key={assignment.id}
              className="flex shrink-0 items-center gap-3"
            >
              <div   className={`flex min-h-[210px] w-[260px] flex-col rounded-xl border p-4 transition-colors ${getAgentCardStyle(agentStatus)}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    {agentType}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt={assignment.agentName}
                      className="h-16 w-16 shrink-0 object-contain"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-2xl font-semibold text-primary">
                      {assignment.agentName.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0 space-y-4">
                    <h4 className="break-words text-lg font-semibold text-card-foreground">
                      {assignment.agentName}
                    </h4>

                    <div className="mt-2">
                      <WorkflowStatusBadge status={agentStatus}  />
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-end gap-1 border-t border-border pt-3">
                  {output && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedOutput({
                          agentName: assignment.agentName,

                          output,
                        })
                      }
                      title="View output"
                      aria-label={`View ${assignment.agentName} output`}
                      className="rounded-lg p-2 mr-auto text-primary transition-colors hover:bg-primary/10 hover:text-foreground hover:cursor-pointer"
                    >
                      <img src="/images/icons/file-text.png" className="w-8 h-8 object-contain" />
                    </button>
                  )}

                  <WorkshopActionButton
                    icon="/images/icons/edit.png"
                    label={
                      assignment.instructions
                        ? "Edit instructions"
                        : "Add instructions"
                    }
                    onClick={() => onEditAgent(workflowId, assignment)}
                    disabled={isRunning || agentStatus === "completed"}
                  />

                  <WorkshopActionButton
                    icon="/images/icons/delete.png"
                    label="Remove worker"
                    onClick={() =>
                      onDeleteAgent(workflowId, assignment.id)
                    }
                    variant="danger"
                    disabled={isRunning || agentStatus === "completed"}
                  />
                </div>
              </div>

              {index !== assignments.length - 1 && (
                <img
                  src="/images/icons/arrow-right.png"
                  alt=""
                  className="h-5 w-5 shrink-0 object-contain"
                />
              )}
            </div>
          );
        })}

        {assignments.length < maxAgents && (
          <>
            {assignments.length > 0 && (
              <img
                src="/images/icons/arrow-right.png"
                alt=""
                className="h-5 w-5 shrink-0 self-center object-contain"
              />
            )}

            <button
              onClick={() => onAddAgent(workflowId)}
              disabled={isRunning}
              className="flex min-h-[210px] w-[190px] shrink-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 text-primary transition-colors hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus size={24} />

              <span className="text-sm font-medium">
                Add Worker
              </span>

              <span className="text-xs text-muted-foreground">
                {maxAgents - assignments.length} slot(s) available
              </span>
            </button>
          </>
        )}
      </div>

      {selectedOutput && (
        <AgentOutputPreviewDialog
          open={!!selectedOutput}
          onOpenChange={(open) => {
            if (!open) setSelectedOutput(null);
          }}
          agentName={selectedOutput.agentName}

          output={selectedOutput.output}
        />
      )}
    </>
  );
}
