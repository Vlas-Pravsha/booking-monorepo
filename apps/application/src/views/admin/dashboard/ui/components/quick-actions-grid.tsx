import { ArrowRight, Settings, Users, UtensilsCrossed } from "lucide-react";
import Link from "next/link";

const QUICK_LINKS = [
  {
    description: "Перевірити вільні та зайняті столики",
    href: "/admin/tables",
    icon: UtensilsCrossed,
    title: "План залу",
  },
  {
    description: "Постійні гості, історія візитів та VIP",
    href: "/admin/customers",
    icon: Users,
    title: "База гостей",
  },
  {
    description: "Оновити меню, фото, графік або контакти",
    href: "/admin/settings",
    icon: Settings,
    title: "Налаштувати сайт",
  },
] as const;

export function QuickActionsGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {QUICK_LINKS.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="group border-border/70 bg-card hover:border-border hover:bg-muted/30 flex items-center justify-between gap-3 rounded-2xl border p-4 shadow-xs transition-all"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="bg-muted text-foreground flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-foreground text-sm font-medium">
                  {item.title}
                </p>
                <p className="text-muted-foreground truncate text-xs">
                  {item.description}
                </p>
              </div>
            </div>
            <ArrowRight className="text-muted-foreground h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        );
      })}
    </div>
  );
}
