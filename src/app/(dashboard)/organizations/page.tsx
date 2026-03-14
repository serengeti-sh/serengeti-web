import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";

export default function OrganizationsPage() {
  return (
    <DashboardLayout title="Organizations">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Organizations</h2>
        <p className="text-muted-foreground">Manage your organizations here.</p>
      </div>
    </DashboardLayout>
  );
}
