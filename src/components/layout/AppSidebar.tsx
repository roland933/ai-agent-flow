
import { NavLink } from "react-router-dom";

const navigation = [
  {
    label: "Welcome",
    icon: "/images/welcome-icon.png",
    path: "/welcome",
  },
  {
    label: "Operations",
    icon: "/images/workshop-icon.png",
    path: "/",
  },
  {
    label: "Crew",
    icon: "/images/crew-icon.png",
    path: "/agents",
  },
  {
    label: "Tasks",
    icon: "/images/tasks-icon.png",
    path: "/tasks",
  },
];

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `group relative flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all duration-200 ${
    isActive
      ? "border-primary/20 bg-primary/10 text-primary shadow-[inset_3px_0_0_0_var(--primary)]"
      : "border-transparent text-muted-foreground hover:border-border hover:bg-accent hover:text-foreground"
  }`;

export default function AppSidebar() {
  return (
    <aside className="relative flex min-h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar/50 p-5 backdrop-blur-xs">
      {/* Workshop Logo */}
      <div className="mb-8 flex justify-center">
        <img
          src="/images/logo.png"
          alt="Santa's Workshop"
          className="h-auto w-[115%] max-w-none object-contain"
        />
      </div>

      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Workspace
      </p>

      <nav className="space-y-1.5">
        {navigation.map(({ label, icon, path }) => (
          <NavLink
            key={label}
            to={path}
            end={path === "/"}
            className={linkClasses}
          >
            <img
              src={icon}
              alt=""
              aria-hidden="true"
            className="h-8 w-8 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
            />

            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
