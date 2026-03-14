"use client";

import { cn } from "@/shared/lib/utils";
import { useSidebarStore } from "@/shared/stores/sidebar-store";
import { TooltipProvider } from "../ui/tooltip";
import { Header } from "./header";
import { MobileSidebar, Sidebar } from "./sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { isCollapsed } = useSidebarStore();

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <Sidebar />
        <MobileSidebar />
        <main
          className={cn(
            "min-h-screen transition-all duration-300 md:ml-60",
            isCollapsed && "md:ml-16",
          )}
        >
          <Header title={title} />
          <div className="p-4">{children}</div>
        </main>
      </div>
    </TooltipProvider>
  );
}
