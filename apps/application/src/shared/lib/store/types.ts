import type { AuthSession } from "@booking/contracts/auth";
import type { Dispatch, UnknownAction } from "@reduxjs/toolkit";

export interface AppState {
  auth: {
    isHydrated: boolean;
    session: AuthSession | null;
    status: "authenticated" | "guest";
  };
}

export type AppDispatch = Dispatch<UnknownAction>;
