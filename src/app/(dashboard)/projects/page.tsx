import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";

export default function ProjectsPage() {
  return (
    <DashboardLayout title="Projects">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Projects</h2>
        <p className="text-muted-foreground">Manage your projects here.</p>
      </div>
    </DashboardLayout>
  );
}
