import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";

export default function SettingsPage() {
  return (
    <DashboardLayout title="Settings">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account settings here.
        </p>
      </div>
    </DashboardLayout>
  );
}
