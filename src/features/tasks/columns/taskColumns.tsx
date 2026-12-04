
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
  hasAssignments,
}: TaskColumnActions): DataTableColumn<Task>[] {
  return [
    {
      key: "id",
      header: "",
      cell: (task) => (
        <TableActions
          actions={[
            // A jelenlegi action konfiguráció helye
          ]}
        />
      ),
    },
    {
      key: "title",
      header: "Task",
      cell: (task) => (
        <div>
          <p className="font-medium text-card-foreground">{task.title}</p>
          <p className="mt-1 max-w-md text-xs text-muted-foreground">
            {task.description}
          </p>
        </div>
      ),
    },
    {
      key: "agentId",
      header: "Assigned workers",
      cell: (task) => (
        <AssignedAgentsCell
          task={task}
          handleOpenAssignments={handleOpenAssignments}
        />
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (task) => <StatusBadge status={task.status} />,
    },
  ];
}
