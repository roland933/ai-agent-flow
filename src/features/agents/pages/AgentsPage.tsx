
import { useState } from "react";
import {
  Plus,
  Bot,
  Pencil,
  Trash2,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { HeaderLayout } from "@/components/layout/HeaderLayout";
import CreateAgentDialog from "@/features/agents/components/CreateAgentDialog";
import EditAgentDialog from "@/features/agents/components/EditAgentDialog";
import { useAgentStore } from "@/features/agents/store/agentStore";
import type { Agent } from "../types/agent";
import { Button } from "@/features/ui/button/Button";
import CreateButton from "@/components/common/ui/CreateButton";

const statusConfig: Record<
  string,
  { label: string; className: string; icon: typeof Clock3 }
> = {
  Running: {
    label: "Working",
    className: "border-primary/25 bg-primary/10 text-primary",
    icon: Clock3,
  },
  Idle: {
    label: "Waiting",
    className: "border-border bg-muted/50 text-muted-foreground",
    icon: Clock3,
  },
  Error: {
    label: "Needs Attention",
    className: "border-rose-400/20 bg-rose-400/10 text-rose-300",
    icon: AlertCircle,
  },
};

const getWorkerAvatar = (name: string) => {
  const normalizedName = name.toLowerCase();

  if (normalizedName.includes("research")) {
    return "/images/avatars/research.png";
  }

  if (
    normalizedName.includes("code") ||
    normalizedName.includes("developer")
  ) {
    return "/images/avatars/code-worker.png";
  }

  if (
    normalizedName.includes("data") ||
    normalizedName.includes("analyst")
  ) {
    return "/images/avatars/data-analyst.png";
  }

  if (
    normalizedName.includes("content") ||
    normalizedName.includes("writer")
  ) {
    return "/images/avatars/content-writer.png";
  }

  return null;
};

export default function AgentsPage() {
  const agents = useAgentStore((state) => state.agents);
  const deleteAgent = useAgentStore((state) => state.deleteAgent);

  const navigate = useNavigate();

  const [createOpen, setCreateOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);

  const handleDelete = (agent: Agent) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${agent.name}?`,
    );

    if (confirmed) {
      deleteAgent(agent.id);
    }
  };

  return (
    <DashboardLayout>

      <HeaderLayout
        title="Workshop Crew"
        subTitle="Manage and configure your workshop workers."
        icon={
          <img
            src="/images/crew-icon.png"
            alt=""
            className="h-7 w-7 object-contain"
          />
        }
      >
        <CreateButton
          onClick={() => setCreateOpen(true)}
        />
      </HeaderLayout>

      {agents.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <Bot size={30} />
          </div>

          <h3 className="text-lg font-semibold text-foreground">
            Your workshop crew is empty
          </h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Add your first worker and start building your workshop crew.
          </p>

          <Button
            title="Add Worker"
            icon={<Plus size={17} />}
            onClick={() => setCreateOpen(true)}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {agents.map((agent) => {
            const status =
              statusConfig[agent.status] ?? statusConfig.Idle;

            const StatusIcon = status.icon;
            const avatar = getWorkerAvatar(agent.name);

            return (
              <div
                key={agent.id}
                onClick={() => navigate(`/agents/${agent.id}`)}
                className="group cursor-pointer rounded-2xl border border-border bg-card/50 p-5 transition-all duration-200 hover:border-primary/40 hover:bg-accent/40"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {/* Worker Avatar */}
                    <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/10">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt={`${agent.name} avatar`}
                          className="h-full w-full object-contain scale-110"
                        />
                      ) : (
                        <Bot size={28} className="text-primary" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-foreground">
                        {agent.name}
                      </h3>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {agent.model}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 text-[11px] font-medium ${status.className}`}
                  >
                    <StatusIcon size={12} />
                    {status.label}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 min-h-[60px] text-sm leading-relaxed text-muted-foreground">
                  {agent.description || "No description available."}
                </p>

                {/* Card Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 size={15} className="text-primary" />
                    <span>
                      <strong className="text-foreground">
                        {agent.tasksCompleted}
                      </strong>{" "}
                      completed tasks
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="Edit worker"
                      aria-label={`Edit ${agent.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        setEditingAgent(agent);
                      }}
                      className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      title="Delete worker"
                      aria-label={`Delete ${agent.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleDelete(agent);
                      }}
                      className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-rose-400/10 hover:text-rose-300"
                    >
                      <Trash2 size={15} />
                    </button>

                    <div className="rounded-lg p-2 text-muted-foreground transition-colors group-hover:text-primary">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CreateAgentDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />

      <EditAgentDialog
        agent={editingAgent}
        onClose={() => setEditingAgent(null)}
      />
    </DashboardLayout>
  );
}
