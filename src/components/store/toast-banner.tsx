"use client";

import * as React from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/store-context";

export function ToastBanner() {
  const { toast, dismissToast, setCartOpen } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-border bg-card/95 p-3.5 text-card-foreground shadow-xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3"
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
        <Check className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold">{toast.title}</p>
        {toast.subtitle && (
          <p className="truncate text-xs text-muted-foreground">
            {toast.subtitle}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          setCartOpen(true);
        }}
        className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] font-medium hover:bg-muted"
      >
        <ShoppingBag className="size-3" />
        Bag
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-muted-foreground hover:text-foreground"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
