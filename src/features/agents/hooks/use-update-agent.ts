import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAgent } from "../api/agent-api";

export function useUpdateAgent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: { name: string; agent_type_id: number };
    }) => updateAgent(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agents"] });
    },
  });
}