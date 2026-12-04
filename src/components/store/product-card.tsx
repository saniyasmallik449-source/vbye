"use client";

import * as React from "react";
import { Eye, Heart, Minus, Plus, ShoppingBag, Sparkles, Star, Zap } from "lucide-react";
import { formatPrice, getDiscountPercent, type Product } from "@/data/products";
import { useStore } from "@/context/store-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    addToCart,
    openProduct,
    startShopNow,
    triggerTryOn,
    wishlist,
    toggleWishlist,
  } = useStore();
  const colorOptions = React.useMemo(
    () =>
      product.colors && product.colors.length > 0
        ? product.colors
        : [{ name: product.colorName, hex: product.colorHex }],
    [product],
  );
  const [selectedSize, setSelectedSize] = React.useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0] ?? "M",
  );
  const [selectedColor, setSelectedColor] = React.useState(
    colorOptions[0]?.name ?? product.colorName,
  );
  const [quantity, setQuantity] = React.useState(1);
  const [hovered, setHovered] = React.useState(false);

  const isSaved = wishlist.includes(product.id);
  const discountPct = getDiscountPercent(product);
  const displayImage =
    hovered && product.backImage ? product.backImage : product.image;

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:border-foreground/25 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.28)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Visual Stage */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/40">
        <button
          type="button"
          onClick={() => openProduct(product)}
          aria-label={`View ${product.name}`}
          className="relative block size-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {product.isTransparentCutout ? (
            <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.9),rgba(236,233,227,0.75))] p-6 dark:bg-[radial-gradient(circle_at_50%_20%,rgba(45,45,48,0.9),rgba(24,24,27,0.95))]">
              <img
                src={displayImage}
                alt={product.name}
                className="h-full w-auto max-w-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.14)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ) : (
            <img
              src={displayImage}
              alt={product.name}
              className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </button>

        {/* Top Badges & Wishlist */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {product.badge && (
              <Badge
                variant="secondary"
                className="border border-border/60 bg-background/90 text-[10px] font-medium tracking-wider uppercase backdrop-blur-md"
              >
                {product.badge}
              </Badge>
            )}
            {product.compareAtPrice && (
              <Badge className="bg-foreground text-[10px] font-medium tracking-wider text-background uppercase">
                {discountPct
                  ? `${discountPct}% OFF`
                  : `Save ${formatPrice(product.compareAtPrice - product.price, product.currency)}`}
              </Badge>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={isSaved ? "Remove from saved" : "Save item"}
            className="pointer-events-auto inline-flex size-8 items-center justify-center rounded-full border border-border/60 bg-background/85 text-foreground backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
          >
            <Heart
              className={`size-3.5 transition-colors ${isSaved ? "fill-foreground text-foreground" : "text-muted-foreground"}`}
            />
          </button>
        </div>

        {/* Quick View & Try Me Out Floating Bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => triggerTryOn(product, selectedSize, selectedColor)}
            className="pointer-events-auto inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-[11px] font-medium text-background shadow-sm transition-opacity hover:opacity-90"
          >
            <Sparkles className="size-3.5" />
            Try Me Out
          </button>
          <button
            type="button"
            onClick={() => openProduct(product)}
            className="pointer-events-auto inline-flex items-center justify-center gap-1 rounded-full border border-border/70 bg-background/92 px-3 py-1.5 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-background"
          >
            <Eye className="size-3.5" />
            View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              {product.brand ?? "Vael Atelier"} · {product.category}
            </p>
            <h3 className="truncate text-sm font-medium tracking-tight text-card-foreground">
              <button
                type="button"
                onClick={() => openProduct(product)}
                className="text-left hover:underline"
              >
                {product.name}
              </button>
            </h3>
            <p className="truncate text-xs text-muted-foreground">
              {product.subtitle}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-semibold tabular-nums">
              {formatPrice(product.price, product.currency)}
            </p>
            {product.compareAtPrice && (
              <p className="text-[11px] text-muted-foreground line-through tabular-nums">
                {formatPrice(product.compareAtPrice, product.currency)}
              </p>
            )}
          </div>
        </div>

        {/* Color & Rating */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1">
              {colorOptions.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Select color ${c.name}`}
                  title={c.name}
                  className={`inline-block size-3.5 rounded-full border transition-transform ${
                    selectedColor === c.name
                      ? "scale-110 border-foreground ring-1 ring-foreground"
                      : "border-foreground/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <span className="truncate">{selectedColor}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="size-3 fill-foreground text-foreground" />
            <span className="font-medium text-foreground tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="tabular-nums">({product.reviewCount})</span>
          </div>
        </div>

        {/* Size & Quantity Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`min-w-7 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  selectedSize === size
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-full border border-border">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <Minus className="size-2.5" />
            </button>
            <span className="min-w-4 text-center text-[11px] font-medium tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <Plus className="size-2.5" />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              addToCart(product, selectedSize, quantity, false, selectedColor)
            }
            className="w-full rounded-full text-xs"
          >
            <ShoppingBag className="size-3.5" />
            Add to Cart
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() =>
              startShopNow(product, selectedSize, quantity, selectedColor)
            }
            className="w-full rounded-full text-xs"
          >
            <Zap className="size-3.5" />
            Buy Now
          </Button>
        </div>
      </div>
    </article>
  );
}
