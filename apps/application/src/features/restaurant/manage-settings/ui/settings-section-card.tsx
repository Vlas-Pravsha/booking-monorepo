import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

interface SettingsSectionCardProps {
  children: ReactNode;
  description: string;
  title: string;
}

export function SettingsSectionCard({
  children,
  description,
  title,
}: SettingsSectionCardProps) {
  return (
    <Card className="border-border/70 bg-card rounded-2xl shadow-xs">
      <CardHeader className="pb-5">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">{children}</CardContent>
    </Card>
  );
}
