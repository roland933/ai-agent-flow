import { useState } from "react";


import { Dialog } from "@/features/ui/dialog/Dialog";
import { FormInput } from "@/features/ui/form/FormInput";
import { Button } from "@/features/ui/button/Button";
import AgentTypeSelect from "@/components/common/ui/AgentTypeSelect";
import { useCreateAgent } from "../hooks/use-create-agent";
import { toast } from "sonner";

type CreateAgentDialogProps = {
  open: boolean;
  onClose: () => void;
};

export default function CreateAgentDialog({
  open,
  onClose,
}: CreateAgentDialogProps) {
  const createAgentMutation = useCreateAgent();

  const [name, setName] = useState("");
  const [agentTypeId, setAgentTypeId] = useState<number | null>(null);

  function resetForm() {
    setName("");
    setAgentTypeId(null);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) onClose();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || agentTypeId === null) return;

    try {
      await createAgentMutation.mutateAsync({
        name: name.trim(),
        agent_type_id: agentTypeId,
      });
      toast.success("Worker created successfully");
      resetForm();
      onClose();
    } catch (error) {
      toast.error("Failed to create worker");
      console.error("Failed to create worker:", error);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Add Workshop Worker"
      description="Configure a new member of your workshop crew."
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
              createAgentMutation.isPending
                ? "Creating..."
                : "Add Worker"
            }
          
            type="submit"
            form="create-agent-form"
            disabled={createAgentMutation.isPending}
          />
        </>
      }
    >
      <form
        id="create-agent-form"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <FormInput
          id="agent-name"
          label="Worker name"
          value={name}
          onChange={setName}
          placeholder="e.g. Gift Research Worker"
          required
        />

        <AgentTypeSelect
          value={agentTypeId}
          onChange={setAgentTypeId}
          disabled={createAgentMutation.isPending}
        />
      </form>
    </Dialog>
  );
}