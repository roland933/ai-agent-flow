
import type { ReactNode } from "react";
import AppSidebar from "@/components/layout/AppSidebar";
import { SnowFall } from "../decorations/SnowFall";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Christmas snowfall */}
     <SnowFall />
     
    <div className="workshop-village" aria-hidden="true" />

      <div className="relative z-10 flex min-h-screen">
        <AppSidebar />

        <div className="min-w-0 flex-1">
          <main className="relative p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
