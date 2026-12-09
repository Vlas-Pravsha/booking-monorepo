import type { Metadata } from "next";

import { RestaurantBookingPage } from "@/views/tenant";

interface Props {
  params: Promise<{ domain: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);

  return {
    description: `Онлайн-бронювання столиків у закладі ${decodedDomain} через TableReserve.`,
    title: `${decodedDomain} — Бронювання столика | TableReserve`,
  };
}

export default async function Page({ params }: Props) {
  const { domain } = await params;
  return <RestaurantBookingPage domain={domain} />;
}
