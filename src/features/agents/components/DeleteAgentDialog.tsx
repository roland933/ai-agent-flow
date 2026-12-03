import { useDeleteAgent } from "../hooks/use-delete-agent";
import type { WorkflowAgent } from "../types/workflow-agent";

import { Dialog } from "@/features/ui/dialog/Dialog";
import { Button } from "@/features/ui/button/Button";
import { toast } from "sonner";

type DeleteAgentDialogProps = {
    agent: WorkflowAgent | null;
    onClose: () => void;
};

export default function DeleteAgentDialog({
    agent,
    onClose,
}: DeleteAgentDialogProps) {
    const deleteAgentMutation = useDeleteAgent();

    async function handleDelete() {
        if (!agent) return;

        try {
            await deleteAgentMutation.mutateAsync(agent.id);
            toast.success("Worker deleted successfully");
            onClose();
        } catch (error) {
            toast.error("Failed to delete worker");
           
        }
    }

    if (!agent) return null;

    return (
        <Dialog
            open={Boolean(agent)}
            onOpenChange={(nextOpen) => {
                if (!nextOpen) onClose();
            }}
            title="Delete worker"
            description={`Are you sure you want to delete "${agent.name}"? This action cannot be undone.`}
            size="md"
            footer={
                <>
                    <Button
                        title="Cancel"
                        variant="secondary"
                        onClick={onClose}
                        disabled={deleteAgentMutation.isPending}
                    />

                    <Button
                        title={
                            deleteAgentMutation.isPending ? "Deleting..." : "Delete Worker"
                        }
                        variant="danger"
                        onClick={handleDelete}
                        disabled={deleteAgentMutation.isPending}
                    />
                </>
            }
        />
    );
}