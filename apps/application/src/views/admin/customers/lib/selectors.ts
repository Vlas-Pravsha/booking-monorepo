import type { Customer } from "@/entities/customer";
import { getLocalMonthKey } from "@/shared/lib/formatters";

import type { CustomerStats } from "../model/types";

export function getAllCustomerTags(customers: readonly Customer[]): string[] {
  const tags = new Set<string>();

  for (const customer of customers) {
    for (const tag of customer.tags) {
      tags.add(tag);
    }
  }

  return [...tags];
}

export function filterCustomers(
  customers: readonly Customer[],
  searchQuery: string,
  tagFilter: string,
  vipOnly = false
): Customer[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return customers.filter((customer) => {
    const matchesSearch =
      normalizedQuery.length === 0 ||
      customer.name.toLowerCase().includes(normalizedQuery) ||
      customer.phone.includes(searchQuery.trim()) ||
      customer.email.toLowerCase().includes(normalizedQuery);

    const matchesTag = tagFilter === "all" || customer.tags.includes(tagFilter);
    const matchesVip = !vipOnly || customer.vip;

    return matchesSearch && matchesTag && matchesVip;
  });
}

export function getCustomerStats(
  customers: readonly Customer[]
): CustomerStats {
  const currentMonthKey = getLocalMonthKey(new Date());

  return {
    newThisMonth: customers.filter(
      (customer) => getLocalMonthKey(customer.createdAt) === currentMonthKey
    ).length,
    thisMonth: customers.filter(
      (customer) =>
        customer.lastVisitAt &&
        getLocalMonthKey(customer.lastVisitAt) === currentMonthKey
    ).length,
    total: customers.length,
    vip: customers.filter((customer) => customer.vip).length,
  };
}
