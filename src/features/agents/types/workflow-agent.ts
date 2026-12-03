export interface WorkflowAgent {
  id: number;
  name: string;
  description: string;
  type: string;
  role: string | null;
   agentTypeId: number;
  responsibilities: string | null;
  expectedOutput: string | null;
  constraints: string | null;
}