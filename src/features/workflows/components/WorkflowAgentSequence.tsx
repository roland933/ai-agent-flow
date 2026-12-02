
import { ArrowRight, Bot, FileText, Pencil, Plus, Trash2 } from "lucide-react";

import type { WorkflowAssignment } from "../types/workflow";
import { default as WorkflowStatusBadge } from "./WorkflowStatusBadge";
import type { WorkflowExecutionApi } from "../types/workflow-api";
import { useState } from "react";
import { AgentOutputPreviewDialog } from "@/features/tasks/components/AgentOutputPreviewDialog";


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
          console.log(result);

          return (
            <div
              key={assignment.id}
              className="flex shrink-0 items-center gap-3"
            >
           <div className="w-[230px] rounded-xl border border-border bg-card p-4 transition-colors">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Bot size={17} />
                </div>

               <h4 className="truncate text-sm font-semibold text-card-foreground">
                  {assignment.agentName}
                </h4>

                <div className="mt-3">
                  <WorkflowStatusBadge status={agentStatus} />
                </div>




             <div className="mt-4 flex items-center justify-end border-t border-border pt-3">
                  {output && (
                    <button
                      onClick={() =>
                        setSelectedOutput({
                          agentName: assignment.agentName,
                          output,
                        })
                      }
                     className="flex cursor-pointer items-center gap-2 p-2 text-xs text-primary transition-colors hover:text-foreground"
                    >
                      <FileText size={16} />

                    </button>
                  )}
                  <button
                    onClick={() => onEditAgent(workflowId, assignment)}
                    disabled={isRunning}
                    title={
                      assignment.instructions
                        ? "Edit instructions"
                        : "Add instructions"
                    }
                  className="cursor-pointer rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
                  >
                   
                      <Pencil size={16} />
                   
                  </button>

                  <button
                    onClick={() => onDeleteAgent(workflowId, assignment.id)}
                    disabled={isRunning}
                    title="Remove agent"
                    className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {index !== assignments.length - 1 && (
                <ArrowRight
                  size={18}
                 className="shrink-0 text-primary"
                />
              )}
            </div>
          );
        })}

        {assignments.length < maxAgents && (
          <>
            {assignments.length > 0 && (
              <ArrowRight
                size={18}
               className="shrink-0 text-primary self-center"
              />
            )}

            <button
              onClick={() => onAddAgent(workflowId)}
              disabled={isRunning}
             className="flex min-h-[190px] w-[190px] shrink-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 text-primary transition-colors hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus size={24} />
              <span className="text-sm font-medium">	Add Worker</span>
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
          assignmentTitle={selectedOutput.agentName}
          output={selectedOutput.output}
        />
      )}
    </>
  );
}
