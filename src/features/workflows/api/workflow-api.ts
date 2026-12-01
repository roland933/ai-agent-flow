import { apiClient } from "@/api/client"
import type { WorkflowOverviewApi,WorkflowTemplateApi,WorkflowTemplateCreateRequest,WorkflowTemplateUpdateRequest,WorkflowRunRequestResponse,WorkflowExecutionApi } from "../types/workflow-api";
import { workflowEndpoints } from "./endpoints";

export async function getWorkflows(): Promise<WorkflowOverviewApi[]> {
  return apiClient<WorkflowOverviewApi[]>(workflowEndpoints.all);
}


export async function createWorkflow(
  data: WorkflowTemplateCreateRequest,
): Promise<WorkflowTemplateApi> {
  return apiClient<WorkflowTemplateApi>(workflowEndpoints.create, {
    method: "POST",
    body: data,
  });
}

export async function deleteWorkflow(id: number): Promise<void> {
  await apiClient<void>(workflowEndpoints.byId(id), {
    method: "DELETE",
  });
}

export async function updateWorkflow(
  id:number,
  data: WorkflowTemplateUpdateRequest,
 
): Promise<WorkflowTemplateApi> {
  return apiClient<WorkflowTemplateApi>(workflowEndpoints.byId(id), {
    method: "PATCH",
    body: data,
  });
}


export async function runWorkflow(
  id: number
): Promise<WorkflowRunRequestResponse> {
  return apiClient<WorkflowRunRequestResponse>(
    workflowEndpoints.run(id),
    {
      method: "POST",
    }
  );
}

export async function getWorkflowStatus(
  taskId: number
): Promise<WorkflowExecutionApi> {
  return apiClient<WorkflowExecutionApi>(
    `/tasks/${taskId}/workflow`
  );
}