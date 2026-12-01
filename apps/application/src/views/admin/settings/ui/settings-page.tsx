"use client";

import {
  Clock,
  ExternalLink,
  ImagePlus,
  Save,
  Sparkles,
  Utensils,
} from "lucide-react";
import Link from "next/link";

import { restaurantValidationSectionSchema } from "@/entities/restaurant";
import type { RestaurantValidationSection } from "@/entities/restaurant";
import {
  RestaurantIdentitySection,
  RestaurantOperationsSection,
  RestaurantSiteContentSection,
} from "@/features/restaurant";
import { surfaceClassNames } from "@/shared/config";
import { buildTenantSiteUrl } from "@/shared/lib/tenant";
import { cn } from "@/shared/lib/utils";
import { AdminPageLoadingState } from "@/shared/ui/admin";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { DashboardShell, PageHeader } from "@/shared/ui/layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";

import { useAdminSettingsPage } from "../model/use-admin-settings-page";

const SETTINGS_TABS = [
  {
    icon: Utensils,
    id: "identity",
    label: "Бренд і контакти",
  },
  {
    icon: ImagePlus,
    id: "content",
    label: "Вітрина сайту",
  },
  {
    icon: Clock,
    id: "operations",
    label: "Графік і столи",
  },
] as const satisfies readonly {
  icon: typeof Utensils;
  id: RestaurantValidationSection;
  label: string;
}[];

export function AdminSettingsPage() {
  const {
    activeTab,
    draft,
    enabledSiteSectionCount,
    errorsBySection,
    hasAttemptedSave,
    isReady,
    isSaving,
    onFieldTouch,
    patchDraft,
    saveDraft,
    sectionIssueCounts,
    setActiveTab,
    siteContentItemCount,
  } = useAdminSettingsPage();

  if (!isReady) {
    return (
      <DashboardShell>
        <div className="flex min-h-[50vh] items-center justify-center">
          <AdminPageLoadingState message="Завантажуємо налаштування ресторану..." />
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <PageHeader
        eyebrow="Конфігурація"
        title="Налаштування"
        subtitle="Тепер адмінка керує тим самим контентом, який бачать гості на доменному сайті."
        insights={[
          {
            label: "Домен",
            tone: "primary",
            value: draft.domain
              ? `${draft.domain}.table-reserve.com`
              : "ще не задано",
          },
          {
            label: "Вітрина",
            tone: "success",
            value: `${enabledSiteSectionCount}/3 секції увімкнено`,
          },
          {
            label: "Контент",
            tone: "info",
            value: `${siteContentItemCount} елементів`,
          },
        ]}
        action={
          <div className="flex items-center gap-3">
            {draft.domain ? (
              <Button variant="outline" asChild>
                <Link
                  href={buildTenantSiteUrl(draft.domain)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Переглянути сайт
                </Link>
              </Button>
            ) : null}
            <Button
              className={surfaceClassNames.actionButton}
              onClick={saveDraft}
              disabled={isSaving}
            >
              <Save className="h-4 w-4" />
              {isSaving ? "Зберігаємо..." : "Зберегти зміни"}
            </Button>
          </div>
        }
      />

      <div className="grid gap-6">
        <Card className="border-border/60 from-primary/10 via-background to-background bg-linear-to-br">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary h-5 w-5" />
              Що змінилось
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="border-border/60 bg-background/80 rounded-2xl border p-4">
              З онбордингу та адмінки тепер редагується одна і та сама модель
              ресторану.
            </div>
            <div className="border-border/60 bg-background/80 rounded-2xl border p-4">
              Меню, галерея та відгуки можна включати або вимикати незалежно.
            </div>
            <div className="border-border/60 bg-background/80 rounded-2xl border p-4">
              Доменний сайт виріс із простої броні в повноцінну презентацію
              бренду.
            </div>
          </CardContent>
        </Card>

        <Tabs
          value={activeTab}
          onValueChange={(nextValue) => {
            const parsedTab =
              restaurantValidationSectionSchema.safeParse(nextValue);

            if (parsedTab.success) {
              setActiveTab(parsedTab.data);
            }
          }}
          className="space-y-4"
        >
          <TabsList className="grid h-auto w-full grid-cols-1 gap-2 rounded-2xl p-1.5 sm:grid-cols-3">
            {SETTINGS_TABS.map((tab) => {
              const Icon = tab.icon;
              const issueCount = sectionIssueCounts[tab.id];
              const hasErrors = issueCount > 0;

              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium",
                    hasErrors && "text-danger data-[state=active]:text-danger"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {hasErrors ? (
                    <span className="bg-danger text-danger-foreground inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold">
                      {issueCount}
                    </span>
                  ) : null}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="identity">
            <RestaurantIdentitySection
              draft={draft}
              errors={errorsBySection.identity}
              onFieldTouch={onFieldTouch}
              onPatch={patchDraft}
              showValidationSummary={hasAttemptedSave}
            />
          </TabsContent>

          <TabsContent value="content">
            <RestaurantSiteContentSection
              draft={draft}
              errors={errorsBySection.content}
              onFieldTouch={onFieldTouch}
              onPatch={patchDraft}
              showValidationSummary={hasAttemptedSave}
            />
          </TabsContent>

          <TabsContent value="operations">
            <RestaurantOperationsSection
              draft={draft}
              errors={errorsBySection.operations}
              onFieldTouch={onFieldTouch}
              onPatch={patchDraft}
              showValidationSummary={hasAttemptedSave}
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  );
}
