import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Welcome to Serengeti</h2>
        <p className="text-muted-foreground">
          Manage your organizations, projects, and settings from here.
        </p>
      </div>
    </DashboardLayout>
  );
}
