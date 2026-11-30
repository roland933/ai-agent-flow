export interface WorkflowAgent {
  id: number;
  name: string;
  description: string;
  type: string;
  role: string | null;
  responsibilities: string | null;
  expectedOutput: string | null;
  constraints: string | null;
}