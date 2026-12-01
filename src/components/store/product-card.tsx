"use client";

import * as React from "react";
import { Eye, Heart, ShoppingBag, Star, Zap } from "lucide-react";
import type { Product } from "@/data/products";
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
    wishlist,
    toggleWishlist,
  } = useStore();
  const [selectedSize, setSelectedSize] = React.useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0] ?? "M",
  );
  const [hovered, setHovered] = React.useState(false);

  const isSaved = wishlist.includes(product.id);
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
                Save ${product.compareAtPrice - product.price}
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

        {/* Quick View Floating Bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => openProduct(product)}
            className="pointer-events-auto inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border/70 bg-background/92 px-3 py-1.5 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-background"
          >
            <Eye className="size-3.5" />
            View Product
          </button>
          {product.backImage && (
            <span className="rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur-md">
              {hovered ? "Back" : "Front"}
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
              {product.category}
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
              ${product.price}
            </p>
            {product.compareAtPrice && (
              <p className="text-[11px] text-muted-foreground line-through tabular-nums">
                ${product.compareAtPrice}
              </p>
            )}
          </div>
        </div>

        {/* Color & Rating */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block size-3 rounded-full border border-foreground/20"
              style={{ backgroundColor: product.colorHex }}
              aria-hidden="true"
            />
            <span>{product.colorName}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="size-3 fill-foreground text-foreground" />
            <span className="font-medium text-foreground tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="tabular-nums">({product.reviewCount})</span>
          </div>
        </div>

        {/* Size Selector */}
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

        {/* Action Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addToCart(product, selectedSize, 1)}
            className="w-full rounded-full text-xs"
          >
            <ShoppingBag className="size-3.5" />
            Add to Cart
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => startShopNow(product, selectedSize)}
            className="w-full rounded-full text-xs"
          >
            <Zap className="size-3.5" />
            Shop Now
          </Button>
        </div>
      </div>
    </article>
  );
}
