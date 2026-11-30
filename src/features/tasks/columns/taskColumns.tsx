
import { Trash2, UserPlus, Play } from "lucide-react";

import type { DataTableColumn } from "@/features/ui/table/types/data-table";
import type { Task } from "../types/task";
import { TableActions } from "@/features/ui/table/TableActions";
import StatusBadge from "@/features/ui/status/StatusBadge";
import { AssignedAgentsCell } from "../components/AssignedAgentsCell";
type TaskColumnActions = {
  onDeleteTask: (task: Task) => void;
  onAssignAgent: (task: Task) => void;
  handleOpenAssignments: (task: Task) => void;
  onRunTask: (task: Task) => void;
  hasAssignments: (task: Task) => boolean;
};

export function getTaskColumns({
  onDeleteTask,
  onAssignAgent,
  handleOpenAssignments,
  onRunTask,
  hasAssignments
}: TaskColumnActions): DataTableColumn<Task>[] {

  return [
    {
      key: "id",
      header: "",
      cell: (task) => (
        <TableActions
          actions={[
     

          ]}
        />

      ),
    },
    {
      key: "title",
      header: "Task",
      cell: (task) => (
        <div>
          <p className="font-medium text-slate-200">{task.title}</p>
          <p className="mt-1 max-w-md text-xs text-slate-500">
            {task.description}
          </p>
        </div>
      ),
    },
    {
      key: "agentId",
      header: "Assigned Agents",
      cell: (task) => (
        <AssignedAgentsCell task={task} handleOpenAssignments={handleOpenAssignments} />
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (task) => {
        return (
          <StatusBadge status={task.status} />

        );
      },
    },


  ];
}
