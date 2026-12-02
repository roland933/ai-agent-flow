
import {
  CheckCircle2,
  Clock3,
  XCircle,
  CirclePause,
  type LucideIcon,
} from "lucide-react";

export const statusConfig = {
  Running: {
    label: "Running",
    icon: Clock3,
    classes: "border-primary/25 bg-primary/10 text-primary",
  },
  Idle: {
    label: "Idle",
    icon: CirclePause,
    classes: "border-border bg-muted/50 text-muted-foreground",
  },
  Error: {
    label: "Error",
    icon: XCircle,
    classes: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  },
  Completed: {
    label: "Completed",
    icon: CheckCircle2,
    classes: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  },
  Failed: {
    label: "Failed",
    icon: XCircle,
    classes: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  },
  Pending: {
    label: "Pending",
    icon: Clock3,
    classes: "border-primary/25 bg-primary/10 text-primary",
  },
  Queued: {
    label: "Queued",
    icon: CirclePause,
    classes: "border-border bg-muted/50 text-muted-foreground",
  },
  Cancelled: {
    label: "Cancelled",
    icon: CirclePause,
    classes: "border-border bg-muted/50 text-muted-foreground",
  },
} satisfies Record<
  string,
  {
    label: string;
    icon: LucideIcon;
    classes: string;
  }
>;

export type Status = keyof typeof statusConfig;
