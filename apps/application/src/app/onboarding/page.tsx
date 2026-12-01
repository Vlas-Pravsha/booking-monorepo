import type { Metadata } from "next";

import { OnboardingPage } from "@/views/marketing";

export const metadata: Metadata = {
  description: "Налаштуйте профіль вашого закладу в системі TableReserve.",
  title: "Налаштування закладу | TableReserve",
};

export default function Page() {
  return <OnboardingPage />;
}
