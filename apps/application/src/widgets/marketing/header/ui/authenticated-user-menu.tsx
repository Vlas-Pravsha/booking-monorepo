"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

import { getUserDisplayName, getUserInitials } from "../lib/user-identity";
import type { AuthMenuAction, UserIdentity } from "../model/types";

interface AuthenticatedUserMenuProps extends UserIdentity {
  actions: readonly AuthMenuAction[];
  onLogout: () => void;
}

export function AuthenticatedUserMenu({
  actions,
  email,
  firstName,
  lastName,
  onLogout,
}: AuthenticatedUserMenuProps) {
  const identity = { email, firstName, lastName };
  const displayName = getUserDisplayName(identity);
  const initials = getUserInitials(identity);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="focus-visible:ring-ring hidden rounded-full transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:inline-flex"
          aria-label="Меню користувача"
        >
          <Avatar className="border-border/60 h-8 w-8 border shadow-sm">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="space-y-1">
          <div className="text-foreground font-semibold">{displayName}</div>
          <div className="text-muted-foreground text-xs font-normal">
            {email}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {actions.map((action) => (
          <DropdownMenuItem key={action.href} asChild>
            <Link href={action.href}>
              <action.icon className="h-4 w-4" />
              {action.label}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onLogout}
          className="text-danger focus:text-danger"
        >
          <LogOut className="h-4 w-4" />
          Вийти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
