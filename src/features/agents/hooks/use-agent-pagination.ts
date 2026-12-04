import { useState } from "react";
import { AGENT_CONFIG } from "../config/config";
import type { WorkflowAgent } from "../types/workflow-agent";

const PAGE_SIZE = AGENT_CONFIG.PAGE_SIZE;

export function useAgentPagination(agent: WorkflowAgent[]) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(agent.length / PAGE_SIZE)
  );

  const visibleAgents = agent.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return {
    currentPage,
    setCurrentPage,
    totalPages,
    visibleAgents,
    pageSize: PAGE_SIZE,
  };
}