import type { AgentApi } from "../types/agent-api";
import type { WorkflowAgent } from "../types/workflow-agent";

export function mapWorkflowAgent(data: AgentApi): WorkflowAgent {
  return {
    id: data.id,
    name: data.name,
    description: data.agent_type.description ?? "",
    type: data.agent_type.name,
    role: data.agent_type.role,
     agentTypeId: data.agent_type_id,
    responsibilities: data.agent_type.responsibilities,
    expectedOutput: data.agent_type.expected_output,
    constraints: data.agent_type.constraints,
  };
}

export function mapWorkflowAgents(data: AgentApi[]): WorkflowAgent[] {
  return data
    .filter((agent) => agent.agent_type.is_active)
    .map(mapWorkflowAgent);
}