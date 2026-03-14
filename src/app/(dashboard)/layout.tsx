import { AuthGuard } from "@/shared/components/layout/auth-guard";
import { DashboardLayout } from "@/shared/components/layout/dashboard-layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthGuard>
  );
}
