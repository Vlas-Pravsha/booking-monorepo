import type { Metadata } from "next";

import { HomePage } from "@/views/marketing";

export const metadata: Metadata = {
  description:
    "Розумна система онлайн-бронювання столиків та керування залом для ресторанів.",
  title: "TableReserve — Система бронювання столиків для ресторанів",
};

export default function Page() {
  return <HomePage />;
}
