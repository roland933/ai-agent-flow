import type { ReactNode } from "react"

type EmptyStateProps = {
    icon?: ReactNode,
    title: string,
    subtitle?: string,
}

export function EmptyState({ title = "No data yet", subtitle, icon }: EmptyStateProps) {

    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                {icon}
            </div>

            <h3 className="text-lg font-semibold text-foreground">
                {title}
            </h3>

            {subtitle && (

                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    {subtitle}
                </p>
            )}
        </div>

    )
}