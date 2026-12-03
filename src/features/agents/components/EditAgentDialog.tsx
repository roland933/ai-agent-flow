import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";

import type { WorkflowAgent } from "../types/workflow-agent";
import { useUpdateAgent } from "../hooks/use-update-agent";

import { Dialog } from "@/features/ui/dialog/Dialog";
import { FormInput } from "@/features/ui/form/FormInput";
import { Button } from "@/features/ui/button/Button";
import AgentTypeSelect from "@/components/common/ui/AgentTypeSelect";
import { toast } from "sonner";

type EditAgentDialogProps = {
  agent: WorkflowAgent | null;
  onClose: () => void;
};

export default function EditAgentDialog({
  agent,
  onClose,
}: EditAgentDialogProps) {
  const updateAgentMutation = useUpdateAgent();

  const [name, setName] = useState("");
  const [agentTypeId, setAgentTypeId] = useState<number | null>(null);

  useEffect(() => {
    if (!agent) return;

    setName(agent.name);
    setAgentTypeId(agent.agentTypeId);
  }, [agent]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!agent || !name.trim() || agentTypeId === null) return;

    try {
      await updateAgentMutation.mutateAsync({
        id: agent.id,
        data: {
          name: name.trim(),
          agent_type_id: agentTypeId,
        },
      });

      onClose();
      toast.success("Worker update successfully");
    } catch (error) {
      toast.success("Failed to update worker");
      console.error("Failed to update worker:", error);
    }
  }

  if (!agent) return null;

  return (
    <Dialog
      open={Boolean(agent)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="Edit worker"
      description="Update your worker configuration."
      size="2xl"
      footer={
        <>
          <Button
            title="Cancel"
            variant="secondary"
            onClick={onClose}
          />
          <Button
            title={
              updateAgentMutation.isPending
                ? "Saving..."
                : "Save Changes"
            }
          
            type="submit"
            form="edit-agent-form"
            disabled={updateAgentMutation.isPending}
          />
        </>
      }
    >
      <form
        id="edit-agent-form"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <FormInput
          id="edit-agent-name"
          label="Worker name"
          value={name}
          onChange={setName}
          placeholder="e.g. Research Worker"
          required
        />

        <AgentTypeSelect
          value={agentTypeId}
          onChange={setAgentTypeId}
          disabled={updateAgentMutation.isPending}
        />
      </form>
    </Dialog>
  );
}