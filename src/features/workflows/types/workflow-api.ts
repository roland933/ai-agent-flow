import type { ExecutionStatus } from "@/features/executions/types/execution";


export type ApiOutputFormat = "markdown" | "json" | "text";

export interface WorkflowAssignmentApi {
  id: number;
  agent_id: number;
  agent_name: string;
  instructions: string | null;
  sequence: number;
}

export interface WorkflowTemplateApi {
  id: number;
  name: string;
  description: string | null;

  task_title: string;
  task_description: string | null;

  output_name: string;
  output_description: string | null;
  output_format: string;

  assignments: WorkflowAssignmentApi[];
}

export interface WorkflowRunApi {
  id: number;
  title: string;
  status: ExecutionStatus;
}

export interface WorkflowOverviewApi extends WorkflowTemplateApi {
  last_run: WorkflowRunApi | null;
  total_runs: number;
}


export interface WorkflowTemplateCreateRequest {
  name: string;
  description: string | null;
  task_title: string;
  task_description: string | null;
  output_name: string;
  output_description: string | null;
  output_format: "markdown" | "json" | "text";
  assignments: {
    agent_id: number;
    instructions: string | null;
    sequence: number;
  }[];
}


export type WorkflowTemplateUpdateRequest = 
  Partial<WorkflowTemplateCreateRequest>;


  export interface UpdateWorkflowMutationParams {
  id: number;
  data: WorkflowTemplateUpdateRequest;
}


export interface WorkflowRunRequestResponse {
  task_id: number;
  status: "accepted";
  message: string;
}

export interface AssignmentResultApi {
  assignment_id: number;
  agent_id: number;
  status: ExecutionStatus;
 output: AgentOutputApi | null;
}

export interface WorkflowExecutionApi {
  task_id: number;
  status: ExecutionStatus;
  message: string;
  results: AssignmentResultApi[];
}


export interface AgentOutputApi {
  agent_id: number;
  result: string;
  status: ExecutionStatus;
}

