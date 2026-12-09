"use client";

import { Clock, ExternalLink, ImagePlus, Save, Utensils } from "lucide-react";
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
import { DashboardShell, PageHeader } from "@/shared/ui/layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";

import { useAdminSettingsPage } from "../model/use-admin-settings-page";
import { UnsavedChangesBar } from "./components/unsaved-changes-bar";

const SETTINGS_TABS = [
  {
    icon: Utensils,
    id: "identity",
    label: "Про заклад і контакти",
  },
  {
    icon: ImagePlus,
    id: "content",
    label: "Оформлення сайту",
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
    discardChanges,
    draft,
    errorsBySection,
    hasAttemptedSave,
    hasUnsavedChanges,
    isReady,
    isSaving,
    onFieldTouch,
    patchDraft,
    saveDraft,
    sectionIssueCounts,
    setActiveTab,
  } = useAdminSettingsPage();

  if (!isReady) {
    return (
      <DashboardShell>
        <AdminPageLoadingState message="Завантажуємо налаштування закладу..." />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <PageHeader
        title="Налаштування"
        subtitle="Керуйте інформацією про заклад, сторінкою бронювання, графіком роботи та списком столів."
        action={
          <>
            {draft.domain ? (
              <Button
                variant="outline"
                size="sm"
                asChild
                className="h-10 gap-2 rounded-xl px-3.5"
              >
                <Link
                  href={buildTenantSiteUrl(draft.domain)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Переглянути сайт</span>
                </Link>
              </Button>
            ) : null}
            <Button
              type="button"
              className={surfaceClassNames.actionButton}
              onClick={saveDraft}
              disabled={isSaving}
            >
              <Save className="h-4 w-4" />
              <span>{isSaving ? "Зберігаємо..." : "Зберегти зміни"}</span>
            </Button>
          </>
        }
      />

      <Tabs
        value={activeTab}
        onValueChange={(nextValue) => {
          const parsedTab =
            restaurantValidationSectionSchema.safeParse(nextValue);

          if (parsedTab.success) {
            setActiveTab(parsedTab.data);
          }
        }}
        className="space-y-5"
      >
        <TabsList className="bg-muted/70 grid h-auto w-full grid-cols-1 gap-2 rounded-2xl p-2 sm:grid-cols-3">
          {SETTINGS_TABS.map((tab) => {
            const Icon = tab.icon;
            const issueCount = sectionIssueCounts[tab.id];
            const hasErrors = issueCount > 0;

            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium sm:text-[0.95rem]",
                  hasErrors && "text-danger data-[state=active]:text-danger"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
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

      <UnsavedChangesBar
        visible={hasUnsavedChanges}
        isSaving={isSaving}
        onDiscard={discardChanges}
        onSave={saveDraft}
      />
    </DashboardShell>
  );
}
