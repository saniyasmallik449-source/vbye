"use client";

import * as React from "react";
import {
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { useStore } from "@/context/store-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export function ProductDetailModal() {
  const { selectedProduct, closeProduct } = useStore();

  if (!selectedProduct) return null;

  return (
    <Dialog
      open={Boolean(selectedProduct)}
      onOpenChange={(open) => {
        if (!open) closeProduct();
      }}
    >
      <ProductDetailContent
        key={selectedProduct.id}
        selectedProduct={selectedProduct}
      />
    </Dialog>
  );
}

function ProductDetailContent({
  selectedProduct,
}: {
  selectedProduct: Product;
}) {
  const {
    openProduct,
    addToCart,
    startShopNow,
    wishlist,
    toggleWishlist,
  } = useStore();

  const [selectedSize, setSelectedSize] = React.useState(
    selectedProduct.sizes[Math.min(1, selectedProduct.sizes.length - 1)] ??
      selectedProduct.sizes[0] ??
      "M",
  );
  const [quantity, setQuantity] = React.useState(1);
  const [angle, setAngle] = React.useState<"front" | "back" | "side">("front");
  const [justAdded, setJustAdded] = React.useState(false);

  const related = React.useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.id !== selectedProduct.id &&
          (p.category === selectedProduct.category ||
            p.collectionId === selectedProduct.collectionId),
      ).slice(0, 3),
    [selectedProduct],
  );

  const isSaved = wishlist.includes(selectedProduct.id);
  const currentImage =
    angle === "back" && selectedProduct.backImage
      ? selectedProduct.backImage
      : angle === "side" && selectedProduct.sideImage
        ? selectedProduct.sideImage
        : selectedProduct.image;

  const handleAdd = () => {
    addToCart(selectedProduct, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <DialogContent className="max-h-[92vh] overflow-y-auto p-0 sm:max-w-4xl">
        <div className="grid md:grid-cols-[1.05fr_1fr]">
          {/* Left Gallery */}
          <div className="relative flex flex-col justify-between bg-muted/40 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary" className="uppercase tracking-wider">
                {selectedProduct.category}
              </Badge>
              {selectedProduct.badge && (
                <Badge variant="outline" className="uppercase tracking-wider">
                  {selectedProduct.badge}
                </Badge>
              )}
            </div>

            <div className="relative my-6 flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl bg-background/60">
              {selectedProduct.isTransparentCutout ? (
                <img
                  src={currentImage}
                  alt={`${selectedProduct.name} - ${angle} view`}
                  className="h-[88%] w-auto max-w-[88%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)] transition-all duration-300"
                />
              ) : (
                <img
                  src={currentImage}
                  alt={selectedProduct.name}
                  className="size-full object-cover"
                />
              )}
            </div>

            {(selectedProduct.backImage || selectedProduct.sideImage) && (
              <div className="flex items-center justify-center gap-2">
                {(
                  [
                    { key: "front", label: "Front", available: true },
                    {
                      key: "back",
                      label: "Back",
                      available: Boolean(selectedProduct.backImage),
                    },
                    {
                      key: "side",
                      label: "Side",
                      available: Boolean(selectedProduct.sideImage),
                    },
                  ] as const
                )
                  .filter((opt) => opt.available)
                  .map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setAngle(opt.key)}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                        angle === opt.key
                          ? "bg-foreground text-background"
                          : "bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <DialogHeader className="text-left">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  <Star className="size-3.5 fill-foreground text-foreground" />
                  {selectedProduct.rating.toFixed(1)}
                </span>
                <span>({selectedProduct.reviewCount} reviews)</span>
                <span>·</span>
                <span>{selectedProduct.colorName}</span>
              </div>
              <DialogTitle className="text-2xl font-medium tracking-tight">
                {selectedProduct.name}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {selectedProduct.subtitle}
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-semibold tabular-nums">
                ${selectedProduct.price}
              </span>
              {selectedProduct.compareAtPrice && (
                <span className="text-sm text-muted-foreground line-through tabular-nums">
                  ${selectedProduct.compareAtPrice}
                </span>
              )}
              <span className="text-xs text-muted-foreground">
                Tax included · Free returns
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {selectedProduct.description}
            </p>

            {/* Details Chips */}
            <div className="flex flex-wrap gap-1.5">
              {selectedProduct.details.map((detail) => (
                <span
                  key={detail}
                  className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {detail}
                </span>
              ))}
            </div>

            <Separator />

            {/* Size & Quantity */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium tracking-wide uppercase">
                  Select Size
                </span>
                <span className="text-muted-foreground">
                  Selected: <strong className="text-foreground">{selectedSize}</strong>
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-10 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedSize === size
                        ? "border-foreground bg-foreground text-background shadow-sm"
                        : "border-border bg-background text-foreground hover:border-foreground/40"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-wide uppercase">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-full border border-border">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="rounded-full"
                >
                  <Minus className="size-3.5" />
                </Button>
                <span className="w-8 text-center text-xs font-medium tabular-nums">
                  {quantity}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="rounded-full"
                >
                  <Plus className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-[1fr_1fr_auto] gap-2.5 pt-1">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleAdd}
                className="rounded-full"
              >
                {justAdded ? (
                  <>
                    <Check className="size-4" />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="size-4" />
                    Add to Cart
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={() => startShopNow(selectedProduct, selectedSize)}
                className="rounded-full"
              >
                <Zap className="size-4" />
                Shop Now
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                aria-label={isSaved ? "Remove from saved" : "Save item"}
                onClick={() => toggleWishlist(selectedProduct)}
                className="rounded-full"
              >
                <Heart
                  className={`size-4 ${isSaved ? "fill-foreground text-foreground" : ""}`}
                />
              </Button>
            </div>

            {/* Fabric & Shipping */}
            <div className="space-y-2 rounded-xl border border-border/70 bg-muted/30 p-3.5 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">Material & Care</p>
              <p>{selectedProduct.fabricCare}</p>
              <div className="flex flex-wrap gap-4 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="size-3.5" />
                  Free express delivery over $150
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5" />
                  30-day atelier returns
                </span>
              </div>
            </div>

            {/* Related Pieces */}
            {related.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                  Complete the Silhouette
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {related.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openProduct(item)}
                      className="group flex flex-col gap-1 rounded-lg border border-border/60 p-1.5 text-left transition-colors hover:border-foreground/40"
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-muted/40">
                        <img
                          src={item.image}
                          alt={item.name}
                          className={`size-full transition-transform duration-300 group-hover:scale-105 ${
                            item.isTransparentCutout
                              ? "object-contain p-1.5"
                              : "object-cover"
                          }`}
                        />
                      </div>
                      <p className="truncate text-[11px] font-medium">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        ${item.price}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
  );
}
