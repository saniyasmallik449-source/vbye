"use client";

import * as React from "react";
import { CheckCircle2, Lock, Sparkles } from "lucide-react";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export function CheckoutModal() {
  const {
    cart,
    checkoutOpen,
    setCheckoutOpen,
    expressCheckoutItem,
    clearCart,
  } = useStore();

  const [fullName, setFullName] = React.useState("Camille Laurent");
  const [email, setEmail] = React.useState("camille@example.com");
  const [address, setAddress] = React.useState("24 Mercer Street, New York, NY");
  const [shipping, setShipping] = React.useState<"standard" | "express">(
    "standard",
  );
  const [orderId, setOrderId] = React.useState<string | null>(null);

  const items = expressCheckoutItem ? [expressCheckoutItem] : cart;
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shippingCost =
    shipping === "express" ? 22 : subtotal >= 150 ? 0 : 15;
  const total = subtotal + shippingCost;

  const handleOpenChange = (open: boolean) => {
    if (!open) setOrderId(null);
    setCheckoutOpen(open);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `MV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generated);
    if (!expressCheckoutItem) {
      clearCart();
    }
  };

  return (
    <Dialog open={checkoutOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        {orderId ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-foreground text-background">
              <CheckCircle2 className="size-7" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Order {orderId}
              </p>
              <h3 className="text-2xl font-medium tracking-tight">
                Thank you for your order
              </h3>
              <p className="mx-auto max-w-[40ch] text-sm text-muted-foreground">
                A confirmation and atelier dispatch summary has been prepared for{" "}
                <strong className="text-foreground">{email}</strong>.
              </p>
            </div>
            <div className="w-full max-w-sm rounded-xl border border-border bg-muted/30 p-4 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Recipient</span>
                <span className="font-medium">{fullName}</span>
              </div>
              <div className="mt-1.5 flex justify-between">
                <span className="text-muted-foreground">Destination</span>
                <span className="font-medium">{address}</span>
              </div>
              <div className="mt-1.5 flex justify-between">
                <span className="text-muted-foreground">Total Paid</span>
                <span className="font-semibold tabular-nums">${total}</span>
              </div>
            </div>
            <Button
              type="button"
              onClick={() => setCheckoutOpen(false)}
              className="mt-2 rounded-full px-8"
            >
              Continue Exploring
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader className="text-left">
              <DialogTitle className="flex items-center gap-2 text-xl font-medium">
                <Sparkles className="size-4" />
                {expressCheckoutItem ? "Express Checkout" : "Atelier Checkout"}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Complete your order below. All pieces ship in recycled garment
                boxes.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmit}
              className="grid gap-6 pt-2 md:grid-cols-[1.15fr_1fr]"
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium" htmlFor="checkout-name">
                    Full Name
                  </label>
                  <Input
                    id="checkout-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium" htmlFor="checkout-email">
                    Email Address
                  </label>
                  <Input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium" htmlFor="checkout-address">
                    Shipping Address
                  </label>
                  <Input
                    id="checkout-address"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-medium">Delivery Method</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShipping("standard")}
                      className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                        shipping === "standard"
                          ? "border-foreground bg-muted/50"
                          : "border-border hover:border-foreground/40"
                      }`}
                    >
                      <p className="font-medium">Standard</p>
                      <p className="text-muted-foreground">
                        {subtotal >= 150 ? "Complimentary" : "$15"} · 3–5 days
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShipping("express")}
                      className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                        shipping === "express"
                          ? "border-foreground bg-muted/50"
                          : "border-border hover:border-foreground/40"
                      }`}
                    >
                      <p className="font-medium">Atelier Courier</p>
                      <p className="text-muted-foreground">$22 · 1–2 days</p>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-muted/30 p-4">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
                    Order Summary
                  </p>
                  <ul className="max-h-48 space-y-2.5 overflow-y-auto pr-1">
                    {items.map((item) => (
                      <li
                        key={`${item.product.id}-${item.size}`}
                        className="flex items-center gap-2.5 text-xs"
                      >
                        <div className="size-11 shrink-0 overflow-hidden rounded-md bg-background">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className={`size-full ${
                              item.product.isTransparentCutout
                                ? "object-contain p-1"
                                : "object-cover"
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium">
                            {item.product.name}
                          </p>
                          <p className="text-muted-foreground">
                            Size {item.size} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-medium tabular-nums">
                          ${item.product.price * item.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <Separator />
                  <div className="flex justify-between pt-1 text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? "Free" : `$${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span className="tabular-nums">${total}</span>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={items.length === 0}
                    className="mt-2 w-full rounded-full"
                  >
                    <Lock className="size-3.5" />
                    Place Order · ${total}
                  </Button>
                </div>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
