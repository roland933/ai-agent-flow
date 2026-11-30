
import { useEffect, useState } from "react";

import { Dialog } from "@/features/ui/dialog/Dialog";
import { Button } from "@/features/ui/button/Button";
import AgentSelector from "@/features/agents/components/AgentSelector";
import { useAgents } from "@/features/agents/hooks/useAgents";
;

type AgentAssignmentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialAgentId?: number | null;
  initialInstructions?: string;
  excludedAgentIds?: number[];
  onSubmit: (data: {
    agentId: number;
    instructions: string;
  }) => void;
};

export default function AgentAssignmentDialog({
  open,
  onOpenChange,
  initialAgentId = null,
  initialInstructions = "",
  excludedAgentIds = [],
  onSubmit,
}: AgentAssignmentDialogProps) {

  const [selectedAgents, setSelectedAgents] = useState<number[]>([]);
  const [instructions, setInstructions] = useState("");

  const {
  data: agents = [],
  isLoading,
  isError,
} = useAgents();

const availableAgents = agents.filter(
  (agent) =>
    !excludedAgentIds.includes(agent.id) ||
    selectedAgents.includes(agent.id),
);

  useEffect(() => {
    if (!open) return;

    setSelectedAgents(
      initialAgentId !== null ? [initialAgentId] : [],
    );
    setInstructions(initialInstructions);
  }, [open, initialAgentId, initialInstructions]);



  const handleSubmit = () => {
    const agentId = selectedAgents[0];

    if (agentId === undefined) return;

    onSubmit({
      agentId,
      instructions: instructions.trim(),
    });

    onOpenChange(false);
  };

  const handleAgentChange = (agentIds: number[]) => {
    setSelectedAgents(agentIds.slice(-1));
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={initialAgentId === null ? "Add agent" : "Edit agent"}
      description="Select an agent and configure its instructions."
      size="7xl"
      footer={
        <>
          <Button
            title="Cancel"
            variant="secondary"
            onClick={() => onOpenChange(false)}
          />
          <Button
            disabled={selectedAgents.length === 0 || isLoading || isError}
            title={initialAgentId === null ? "Add agent" : "Save changes"}
            onClick={handleSubmit}
          />
        </>
      }
    >
      <div className="space-y-5">
        
          <AgentSelector
            agents={availableAgents}
            selectedAgents={selectedAgents}
            onChange={handleAgentChange}
          />
        

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-200">
            Agent instructions
          </label>

          <textarea
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            placeholder="Describe what this agent should do in this workflow..."
            rows={15}
            className="w-full resize-none rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
          />
        </div>
      </div>
    </Dialog>
  );
}
