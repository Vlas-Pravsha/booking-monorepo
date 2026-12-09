import type { Table } from "@/entities/table";

export type ViewMode = "grid" | "list";
export type TableStatusFilter = "all" | Table["status"];

export interface TableStats {
  available: number;
  maintenance: number;
  occupied: number;
  reserved: number;
  total: number;
  totalSeats: number;
}
