import { Check } from "lucide-react";
import type { WorkflowAgent } from "../types/workflow-agent";

type AgentSelectorProps = {
  agents: WorkflowAgent[];
  selectedAgents: number[];
  onChange: (selectedAgents: number[]) => void;
  maxSelected?: number;
};

export default function AgentSelector({
  agents,
  selectedAgents,
  onChange,
  maxSelected,
}: AgentSelectorProps) {
  const toggleAgent = (agentId: number) => {
    const isSelected = selectedAgents.includes(agentId);

    if (isSelected) {
      onChange(selectedAgents.filter((id) => id !== agentId));
      return;
    }

    if (maxSelected && selectedAgents.length >= maxSelected) {
      return;
    }

    onChange([...selectedAgents, agentId]);
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {agents.map((agent) => {
        const isSelected = selectedAgents.includes(agent.id);

        return (
          <button
            key={agent.id}
            type="button"
            onClick={() => toggleAgent(agent.id)}
            aria-pressed={isSelected}
            className={`relative w-full hover:cursor-pointer flex flex-col gap-3 rounded-xl border p-4 pr-12 text-left transition-all ${isSelected
                ? "border-primary/50 bg-primary/10"
                : "border-border bg-card hover:border-primary/40"
              }`}
          >
            <div className="flex items-center justify-between gap-4">
             <div className="flex flex-col gap-1">
                  <span className="font-semibold text-card-foreground">
                    {agent.name}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    {agent.type}
                  </span>
                </div>

             <span
  className={`absolute right-4 top-8 flex size-5 -translate-y-1/2 items-center justify-center rounded-full border ${
    isSelected
      ? "border-primary bg-primary text-primary-foreground"
      : "border-muted-foreground/50 text-transparent"
  }`}
>
  {isSelected && <Check size={13} />}
</span>
            </div>



            <p className="text-xs leading-relaxed text-muted-foreground">
              {agent.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}