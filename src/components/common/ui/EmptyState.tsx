import type { ReactNode } from "react"

type EmptyStateProps = {
    icon?: ReactNode,
    title: string,
    subtitle?: string,
}

export function EmptyState({ title = "No data yet", subtitle, icon }: EmptyStateProps) {

    return (
        <div className="rounded-2xl border border-dashed border-white/10 py-12 text-center w-full">
            <div className="flex justify-center mb-5">
                 {icon}
            </div>
           

            <p className="text-lg font-medium text-muted-foreground">{title}</p>
            {subtitle && (
                <p className="mt-1 text-md text-[#9299AA]">{subtitle}</p>
            )}

        </div>
    )
}