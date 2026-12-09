import type { Metadata } from "next";

import { AuthGuard } from "@/features/auth/session";
import { AdminShell } from "@/widgets/admin";

export const metadata: Metadata = {
  title: "Кабінет закладу | TableReserve",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard mode="protected">
      <AdminShell>{children}</AdminShell>
    </AuthGuard>
  );
}
