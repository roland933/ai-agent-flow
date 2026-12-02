
import type { ReactNode } from "react";

type HeaderLayoutProps = {
  title: string;
  subTitle?: string;
  children?: ReactNode;
  icon?: ReactNode;
};

export function HeaderLayout({
  title,
  subTitle,
  icon,
  children,
}: HeaderLayoutProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
            {icon}
          </div>
        )}

        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            {title}
          </h1>

          {subTitle && (
            <p className="mt-1 text-sm text-muted-foreground">
              {subTitle}
            </p>
          )}
        </div>
      </div>

      {children}
    </div>
  );
}
