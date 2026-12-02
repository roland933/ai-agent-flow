
import {
  Bot,
  ClipboardList,
  LayoutDashboard,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Workshop Overview", icon: LayoutDashboard, path: "/" },
  { label: "Crew", icon: Bot, path: "/agents" },
  { label: " Tasks", icon: ClipboardList, path: "/tasks" },
];

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `group relative flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all duration-200 ${
    isActive
      ? "border-primary/20 bg-primary/10 text-primary shadow-[inset_3px_0_0_0_var(--primary)]"
      : "border-transparent text-muted-foreground hover:border-border hover:bg-accent hover:text-foreground"
  }`;

export default function AppSidebar() {
  return (
    <aside className="relative flex min-h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-5">
      <div className="mb-10 flex items-center gap-3">
       <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          <Bot size={23} />
        </div>

        <div>
         <h1 className="font-semibold tracking-tight text-sidebar-foreground">
          Santa's Workshop
          </h1>
          <p className="text-xs text-muted-foreground">AI Workflow Platform</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Workspace
      </p>

      <nav className="space-y-1.5">
        {navigation.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={label}
            to={path}
            end={path === "/"}
            className={linkClasses}
          >
            <Icon
              size={18}
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

     
    </aside>
  );
}
