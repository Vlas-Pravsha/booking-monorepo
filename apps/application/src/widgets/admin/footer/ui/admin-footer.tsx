import { getYear } from "date-fns";

const CURRENT_YEAR = getYear(new Date());

export function AdminFooter() {
  return (
    <footer className="bg-card mt-auto rounded-xl border px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div>
          <p className="text-foreground text-sm font-semibold">
            TableReserve Admin
          </p>
          <p className="text-muted-foreground mt-1 text-xs">
            Панель для бронювань, керування столами та базою гостей.
          </p>
        </div>
        <p className="text-muted-foreground text-xs">
          © {CURRENT_YEAR} · v0.1.0
        </p>
      </div>
    </footer>
  );
}
