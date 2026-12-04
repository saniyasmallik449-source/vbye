"use client";

import * as React from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice, summarizeBagTotals } from "@/data/products";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    isCartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    startCartCheckout,
    openProduct,
  } = useStore();

  const summary = summarizeBagTotals(cart, "standard");

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4 text-left">
          <div className="flex items-center justify-between pr-8">
            <SheetTitle className="flex items-center gap-2 text-base font-medium">
              <ShoppingBag className="size-4" />
              Shopping Bag
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums">
                {cartCount}
              </span>
            </SheetTitle>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
          <SheetDescription className="text-xs text-muted-foreground">
            {summary.remainingForFree > 0
              ? `Add ${summary.remainingText} more for complimentary express shipping.`
              : "You have unlocked complimentary express shipping."}
          </SheetDescription>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-foreground transition-all duration-500"
              style={{ width: `${summary.freeProgress}%` }}
            />
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-3">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full border border-border bg-muted/40">
                <ShoppingBag className="size-6 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Your shopping bag is empty</p>
                <p className="max-w-[26ch] text-xs text-muted-foreground">
                  Explore the interactive clothing rail or browse our seasonal
                  collections to add pieces.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={() => setCartOpen(false)}
              >
                Explore the Edit
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => {
                const itemColor = item.color ?? item.product.colorName;
                return (
                  <li
                    key={`${item.product.id}-${item.size}-${itemColor}`}
                    className="flex gap-3.5 rounded-xl border border-border/70 bg-card p-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        openProduct(item.product);
                      }}
                      className="size-20 shrink-0 overflow-hidden rounded-lg bg-muted/40"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className={`size-full ${
                          item.product.isTransparentCutout
                            ? "object-contain p-1.5"
                            : "object-cover"
                        }`}
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Size {item.size} · {itemColor}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.product.name}`}
                          onClick={() =>
                            removeFromCart(item.product.id, item.size, itemColor)
                          }
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity - 1,
                                itemColor,
                              )
                            }
                            className="p-1.5 text-muted-foreground hover:text-foreground"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity + 1,
                                itemColor,
                              )
                            }
                            className="p-1.5 text-muted-foreground hover:text-foreground"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold tabular-nums">
                          {formatPrice(
                            item.product.price * item.quantity,
                            item.product.currency,
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <SheetFooter className="border-t border-border bg-muted/20 p-4">
            <div className="w-full space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="tabular-nums">{summary.subtotalText}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>
                  {summary.isFreeStandard ? "Complimentary" : summary.shippingText}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-base font-semibold">
                <span>Estimated Total</span>
                <span className="tabular-nums">{summary.totalText}</span>
              </div>
            </div>

            <Button
              type="button"
              size="lg"
              onClick={startCartCheckout}
              className="mt-2 w-full rounded-full"
            >
              Proceed to Checkout · Buy Now
              <ArrowRight className="size-4" />
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
