
export interface AgentTypeApi {
  id: number;
  name: string;
  description: string | null;
  is_active: boolean;
  role: string | null;
  responsibilities: string | null;
  expected_output: string | null;
  constraints: string | null;
}

export interface AgentApi {
  id: number;
  name: string;
  agent_type_id: number;
  agent_type: AgentTypeApi;
}


export interface AgentCreateRequest {
  name: string;
  agent_type_id: number;
}

export interface AgentUpdateRequest {
  name: string;
  agent_type_id: number;
}