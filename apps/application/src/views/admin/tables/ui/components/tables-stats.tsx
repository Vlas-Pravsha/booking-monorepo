import { Armchair, CalendarClock, CheckCircle2, Users } from "lucide-react";

import type { SummaryStatItem } from "@/shared/ui/stats";
import { SummaryStatsGrid } from "@/shared/ui/stats";

import type { TableStats } from "../../model/types";

interface TablesStatsProps {
  stats: TableStats;
}

export function TablesStats({ stats }: TablesStatsProps) {
  const items: readonly SummaryStatItem[] = [
    {
      hint: `Загалом ${stats.totalSeats} місць`,
      icon: Armchair,
      label: "Усього столів",
      tone: "primary",
      value: stats.total,
    },
    {
      hint: "Готові до посадки",
      icon: CheckCircle2,
      label: "Вільні",
      tone: "success",
      value: stats.available,
    },
    {
      hint: "Гості вже в залі",
      icon: Users,
      label: "Зайняті",
      tone: "warning",
      value: stats.occupied,
    },
    {
      hint: "Очікують гостей",
      icon: CalendarClock,
      label: "Зарезервовані",
      tone: "info",
      value: stats.reserved,
    },
  ];

  return <SummaryStatsGrid items={items} />;
}
