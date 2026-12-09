import { Suspense } from "react";

import { AdminBookingsPage } from "@/views/admin";

export default function Page() {
  return (
    <Suspense>
      <AdminBookingsPage />
    </Suspense>
  );
}
