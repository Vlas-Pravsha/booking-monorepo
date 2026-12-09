import { Suspense } from "react";

import { AdminSettingsPage } from "@/views/admin";

export default function Page() {
  return (
    <Suspense>
      <AdminSettingsPage />
    </Suspense>
  );
}
