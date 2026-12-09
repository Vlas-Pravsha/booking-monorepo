import { getYear } from "date-fns";

const CURRENT_YEAR = getYear(new Date());

export function AdminFooter() {
  return (
    <footer className="border-border/60 text-muted-foreground mt-4 flex flex-col items-center justify-between gap-2 border-t pt-5 text-xs sm:flex-row">
      <p>TableReserve · Кабінет керування закладом</p>
      <p>© {CURRENT_YEAR} TableReserve</p>
    </footer>
  );
}
