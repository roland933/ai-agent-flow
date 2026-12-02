import { ClipboardList } from "lucide-react";

interface WorkflowTaskSectionProps {
  title: string;
}

export default function WorkflowTaskSection({
  title,
}: WorkflowTaskSectionProps) {
  return (
    <div className="mb-5 rounded-xl border border-border bg-secondary/60 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
       <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <ClipboardList size={14} />
          Shared task
        </div>
      </div>

    <p className="text-sm font-medium text-card-foreground">{title}</p>
    </div>
  );
}