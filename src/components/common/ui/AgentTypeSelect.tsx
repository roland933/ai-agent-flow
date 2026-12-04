import { FormSelect } from "@/features/ui/form/FormSelect";
import { useAgentTypes } from "@/features/agents/hooks/use-agent-types";

type AgentTypeSelectProps = {
  value: number | null;
  onChange: (value: number) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
};

export default function AgentTypeSelect({
  value,
  onChange,
  label = "Worker type",
  placeholder = "Select a worker type",
  disabled = false,
}: AgentTypeSelectProps) {
  const { data: agentTypes = [], isLoading } = useAgentTypes();

  const options = agentTypes.map((agentType) => ({
    label: agentType.name,
    value: String(agentType.id),
  }));

  

  return (
    <FormSelect
      label={label}
      value={value === null ? "" : String(value)}
      onChange={(selectedValue) => onChange(Number(selectedValue))}
      options={options}
      placeholder={isLoading ? "Loading worker types..." : options.length === 0 ? "No workers yet" : placeholder}
      disabled={disabled || isLoading || options.length == 0}
    />
  );
}