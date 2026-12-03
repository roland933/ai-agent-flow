
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Overview from "@/features/overview/pages/Overview";
import AgentDetails from "@/features/agents/pages/AgentDetails";
import AgentsPage from "@/features/agents/pages/AgentsPage";
import TasksPage from "@/features/tasks/pages/TasksPage";
import WelcomePage from "@/features/welcome/pages/WelcomePage";
export default function App() {
  return (
   
      <BrowserRouter>
      <Routes>
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/" element={<Overview />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/agents/:agentId" element={<AgentDetails />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </BrowserRouter>
   
  );
}
