"use client";

import * as React from "react";
import {
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { formatPrice, summarizeBagTotals } from "@/data/products";
import { useStore, type CartItem } from "@/context/store-context";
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

type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "upi",
    label: "UPI / QR",
    subtitle: "GPay, PhonePe",
    icon: Smartphone,
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    subtitle: "Visa, Mastercard",
    icon: CreditCard,
  },
  {
    id: "netbanking",
    label: "Net Banking",
    subtitle: "Major banks",
    icon: Building2,
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    subtitle: "Pay at doorstep",
    icon: Banknote,
  },
];

function generateOrderId(): string {
  const bytes = new Uint32Array(1);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
    return `MV-${100000 + (bytes[0] % 900000)}`;
  }
  return `MV-${100000 + (Date.now() % 900000)}`;
}

interface ConfirmedOrderSnapshot {
  orderId: string;
  fullName: string;
  mobile: string;
  address: string;
  pincode: string;
  paymentLabel: string;
  items: CartItem[];
  totalText: string;
}

export function CheckoutModal() {
  const {
    cart,
    checkoutOpen,
    setCheckoutOpen,
    expressCheckoutItem,
    clearCart,
  } = useStore();

  const [fullName, setFullName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [pincode, setPincode] = React.useState("");
  const [shipping, setShipping] = React.useState<"standard" | "express">(
    "standard",
  );
  const [paymentMethod, setPaymentMethod] =
    React.useState<PaymentMethod>("upi");
  const [formError, setFormError] = React.useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] =
    React.useState<ConfirmedOrderSnapshot | null>(null);

  const items = expressCheckoutItem ? [expressCheckoutItem] : cart;
  const bagSummary = summarizeBagTotals(items, shipping);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setConfirmedOrder(null);
      setFormError(null);
    }
    setCheckoutOpen(open);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsMobile = mobile.replace(/\D/g, "");
    const trimmedAddress = address.trim();
    const trimmedPincode = pincode.trim();

    if (!trimmedName) {
      setFormError("Please enter customer full name.");
      return;
    }
    if (digitsMobile.length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!trimmedAddress) {
      setFormError("Please enter delivery address.");
      return;
    }
    if (!/^\d{5,6}$/.test(trimmedPincode)) {
      setFormError("Please enter a valid 5 or 6 digit pincode.");
      return;
    }

    setFormError(null);
    const paymentLabel =
      PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)?.label ?? "UPI / QR";
    const generated = generateOrderId();

    setConfirmedOrder({
      orderId: generated,
      fullName: trimmedName,
      mobile: mobile.trim(),
      address: trimmedAddress,
      pincode: trimmedPincode,
      paymentLabel,
      items: items.map((item) => ({ ...item })),
      totalText: bagSummary.totalText,
    });

    if (!expressCheckoutItem) {
      clearCart();
    }
  };

  return (
    <Dialog open={checkoutOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        {confirmedOrder ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-foreground text-background">
              <CheckCircle2 className="size-7" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Order Confirmed · {confirmedOrder.orderId}
              </p>
              <h3 className="text-2xl font-medium tracking-tight">
                Thank you for your order
              </h3>
              <p className="mx-auto max-w-[44ch] text-sm text-muted-foreground">
                Your order confirmation has been registered for{" "}
                <strong className="text-foreground">
                  {confirmedOrder.fullName}
                </strong>{" "}
                ({confirmedOrder.mobile}).
              </p>
            </div>

            <div className="w-full max-w-md space-y-2 rounded-xl border border-border bg-muted/30 p-4 text-left text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Customer</span>
                <span className="font-medium">{confirmedOrder.fullName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Mobile Number</span>
                <span className="font-medium tabular-nums">
                  {confirmedOrder.mobile}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Delivery Address</span>
                <span className="text-right font-medium">
                  {confirmedOrder.address} — {confirmedOrder.pincode}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Payment Option</span>
                <span className="font-medium">
                  {confirmedOrder.paymentLabel}
                </span>
              </div>

              <Separator className="my-2" />

              <ul className="space-y-1.5">
                {confirmedOrder.items.map((item) => {
                  const color = item.color ?? item.product.colorName;
                  return (
                    <li
                      key={`${item.product.id}-${item.size}-${color}`}
                      className="flex justify-between gap-2"
                    >
                      <span className="truncate text-muted-foreground">
                        {item.product.name} ({color}, {item.size}) ×{" "}
                        {item.quantity}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatPrice(
                          item.product.price * item.quantity,
                          item.product.currency,
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <Separator className="my-2" />

              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="text-sm font-semibold tabular-nums">
                  {confirmedOrder.totalText}
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => handleOpenChange(false)}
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
                {expressCheckoutItem ? "Buy Now · Express Checkout" : "Atelier Checkout"}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Complete your delivery details and choose a payment option to place
                your order.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmit}
              className="grid gap-6 pt-2 md:grid-cols-[1.15fr_1fr]"
            >
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-medium"
                      htmlFor="checkout-name"
                    >
                      Customer Name
                    </label>
                    <Input
                      id="checkout-name"
                      required
                      placeholder="Full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-medium"
                      htmlFor="checkout-mobile"
                    >
                      Mobile Number
                    </label>
                    <Input
                      id="checkout-mobile"
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-[1fr_130px]">
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-medium"
                      htmlFor="checkout-address"
                    >
                      Delivery Address
                    </label>
                    <Input
                      id="checkout-address"
                      required
                      placeholder="House / Street / City"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-medium"
                      htmlFor="checkout-pincode"
                    >
                      Pincode
                    </label>
                    <Input
                      id="checkout-pincode"
                      required
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="e.g. 400001"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                    />
                  </div>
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
                        {bagSummary.isFreeStandard
                          ? "Complimentary"
                          : formatPrice(
                              bagSummary.shippingCurrency === "₹" ? 99 : 15,
                              bagSummary.shippingCurrency,
                            )}{" "}
                        · 3–5 days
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
                      <p className="text-muted-foreground">
                        {formatPrice(
                          bagSummary.expressShipping,
                          bagSummary.shippingCurrency,
                        )}{" "}
                        · 1–2 days
                      </p>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-medium">Payment Options</p>
                  <div className="grid grid-cols-2 gap-2">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentMethod(opt.id)}
                          aria-pressed={active}
                          className={`flex items-start gap-2 rounded-xl border p-2.5 text-left text-xs transition-colors ${
                            active
                              ? "border-foreground bg-muted/50"
                              : "border-border hover:border-foreground/40"
                          }`}
                        >
                          <Icon className="mt-0.5 size-3.5 shrink-0" />
                          <div className="min-w-0">
                            <p className="truncate font-medium">{opt.label}</p>
                            <p className="truncate text-[11px] text-muted-foreground">
                              {opt.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
                  >
                    {formError}
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-muted/30 p-4">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Order Summary
                  </p>
                  <ul className="max-h-52 space-y-2.5 overflow-y-auto pr-1">
                    {items.map((item) => {
                      const color = item.color ?? item.product.colorName;
                      return (
                        <li
                          key={`${item.product.id}-${item.size}-${color}`}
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
                              {color} · Size {item.size} × {item.quantity}
                            </p>
                          </div>
                          <span className="font-medium tabular-nums">
                            {formatPrice(
                              item.product.price * item.quantity,
                              item.product.currency,
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <Separator />
                  <div className="flex justify-between pt-1 text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{bagSummary.subtotalText}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="tabular-nums">{bagSummary.shippingText}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>Total Amount</span>
                    <span className="tabular-nums">{bagSummary.totalText}</span>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={items.length === 0}
                    className="mt-2 w-full rounded-full"
                  >
                    <Lock className="size-3.5" />
                    Place Order · {bagSummary.totalText}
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
