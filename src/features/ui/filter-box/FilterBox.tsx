
import { ListFilter } from "lucide-react";
import type { ReactNode } from "react";

type FilterBoxProps = {
  children: ReactNode;
  onReset: () => void;
  title?: string;
  resetLabel?: string;
};

export function FilterBox({
  children,
  onReset,
  title = "Filters",
  resetLabel = "Reset filters",
}: FilterBoxProps) {
  return (
    <section className="mb-6 rounded-2xl border border-border bg-card/30 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold text-card-foreground">
          <ListFilter size={17} className="text-primary" />
          {title}
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          {resetLabel}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {children}
      </div>
    </section>
  );
}
