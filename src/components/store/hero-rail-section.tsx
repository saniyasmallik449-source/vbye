"use client";

import * as React from "react";
import {
  ArrowDownRight,
  Check,
  Eye,
  Heart,
  Mic,
  MicOff,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import ClothingRailHero, {
  type RailGarment,
} from "@/components/ui/product-rail-gallery";
import {
  formatPrice,
  getComplementaryProducts,
  getDiscountPercent,
  getRailItemsForStyle,
  getSimilarProducts,
  getSimilarSubtitle,
  matchVoiceToStyleCategory,
  PRODUCTS,
  STYLE_CATEGORIES,
  type Product,
  type StyleCategory,
} from "@/data/products";
import { useStore } from "@/context/store-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BrowserSpeechAlternative {
  transcript: string;
}

interface BrowserSpeechResult {
  0: BrowserSpeechAlternative;
}

interface BrowserSpeechResultList {
  0: BrowserSpeechResult;
}

interface BrowserSpeechEvent extends Event {
  results: BrowserSpeechResultList;
}

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: BrowserSpeechEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

const noopSubscribe = () => () => {};

function getSpeechConstructor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function RailDetailActions({
  garment,
  close,
}: {
  garment: RailGarment;
  close: () => void;
}) {
  const { addToCart, openProduct, startShopNow, triggerTryOn } = useStore();
  const product = React.useMemo(
    () => PRODUCTS.find((p) => p.id === garment.id) ?? PRODUCTS[0],
    [garment.id],
  );
  const colorOptions = React.useMemo(
    () =>
      product.colors && product.colors.length > 0
        ? product.colors
        : [{ name: product.colorName, hex: product.colorHex }],
    [product],
  );
  const similarItems = React.useMemo(
    () => getSimilarProducts(product, 3),
    [product],
  );
  const [size, setSize] = React.useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M",
  );
  const [color, setColor] = React.useState(
    colorOptions[0]?.name ?? product.colorName,
  );
  const [quantity, setQuantity] = React.useState(1);

  return (
    <div className="flex flex-col gap-3 border-t border-border/70 pt-4">
      <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
        <span className="mr-1 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Size
        </span>
        {product.sizes.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSize(s)}
            className={`min-w-8 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
              size === s
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-muted-foreground hover:border-foreground/50 hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
        <span className="ml-auto text-sm font-semibold tabular-nums">
          {formatPrice(product.price * quantity, product.currency)}
        </span>
      </div>

      {/* Color & Quantity row */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            Color
          </span>
          {colorOptions.map((c) => {
            const active = color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                aria-label={`Color ${c.name}`}
                aria-pressed={active}
                title={c.name}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${
                  active
                    ? "border-foreground bg-muted font-medium text-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-foreground/40"
                }`}
              >
                <span
                  className="size-2.5 rounded-full border border-foreground/20"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                {c.name}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center rounded-full border border-border">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-1.5 text-muted-foreground hover:text-foreground"
          >
            <Minus className="size-3" />
          </button>
          <span className="min-w-6 text-center text-xs font-medium tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="p-1.5 text-muted-foreground hover:text-foreground"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addToCart(product, size, quantity, false, color)}
          className="rounded-full px-4"
        >
          <ShoppingBag className="size-3.5" />
          Add to Cart
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => {
            close();
            triggerTryOn(product, size, color);
          }}
          className="rounded-full px-4"
        >
          <Sparkles className="size-3.5" />
          Try Me Out
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            close();
            openProduct(product);
          }}
          className="rounded-full px-3"
        >
          <Eye className="size-3.5" />
          Details
        </Button>

        <Button
          type="button"
          variant="default"
          size="sm"
          onClick={() => {
            close();
            startShopNow(product, size, quantity, color);
          }}
          className="rounded-full px-4"
        >
          <Zap className="size-3.5" />
          Buy Now
        </Button>
      </div>

      {similarItems.length > 0 && (
        <div className="space-y-1.5 border-t border-border/60 pt-3">
          <p className="text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
            Similar Collection
          </p>
          <div className="grid grid-cols-3 gap-2">
            {similarItems.map((sim) => (
              <button
                key={sim.id}
                type="button"
                onClick={() => {
                  close();
                  openProduct(sim);
                }}
                className="group flex flex-col gap-1 rounded-lg border border-border/70 bg-background/80 p-1.5 text-left transition-colors hover:border-foreground/45"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded bg-muted/40">
                  <img
                    src={sim.image}
                    alt={sim.name}
                    className={`size-full transition-transform duration-300 group-hover:scale-105 ${
                      sim.isTransparentCutout
                        ? "object-contain p-1"
                        : "object-cover"
                    }`}
                  />
                </div>
                <p className="truncate text-[11px] font-medium">{sim.name}</p>
                <p className="text-[10px] text-muted-foreground tabular-nums">
                  {formatPrice(sim.price, sim.currency)}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SelectedProductShowcase({
  product,
  onSelectProduct,
}: {
  product: Product;
  onSelectProduct: (next: Product) => void;
}) {
  const {
    addToCart,
    startShopNow,
    triggerTryOn,
    openProduct,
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

  const [size, setSize] = React.useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ??
      product.sizes[0] ??
      "M",
  );
  const [color, setColor] = React.useState(
    colorOptions[0]?.name ?? product.colorName,
  );
  const [quantity, setQuantity] = React.useState(1);
  const [angle, setAngle] = React.useState<"front" | "back" | "side">("front");
  const [justAdded, setJustAdded] = React.useState(false);

  const similarProducts = React.useMemo(
    () => getSimilarProducts(product, 4),
    [product],
  );
  const similarSubtitle = React.useMemo(
    () => getSimilarSubtitle(product),
    [product],
  );
  const complementaryProducts = React.useMemo(
    () => getComplementaryProducts(product, 4),
    [product],
  );
  const discountPct = getDiscountPercent(product);

  const isSaved = wishlist.includes(product.id);
  const activeImage =
    angle === "back" && product.backImage
      ? product.backImage
      : angle === "side" && product.sideImage
        ? product.sideImage
        : product.image;

  const handleAdd = () => {
    addToCart(product, size, quantity, false, color);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      id="hanger-spotlight"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 pt-14 pb-16 sm:px-6 lg:px-8"
    >
      {/* 1. Selected Product Full Display */}
      <div className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-[0_18px_50px_-34px_rgba(0,0,0,0.22)]">
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* Larger Product Image Stage */}
          <div className="relative flex flex-col justify-between bg-muted/35 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="secondary" className="uppercase tracking-wider">
                  {product.category}
                </Badge>
                {product.styleCategories.map((style) => (
                  <Badge
                    key={style}
                    variant="outline"
                    className="bg-background/70 text-[10px] uppercase tracking-wider"
                  >
                    {style}
                  </Badge>
                ))}
              </div>
              {product.badge && (
                <Badge className="bg-foreground text-[10px] uppercase tracking-wider text-background">
                  {product.badge}
                </Badge>
              )}
            </div>

            <div className="relative my-5 flex aspect-[4/5] max-h-[430px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,0.95),rgba(236,233,227,0.75))]">
              {product.isTransparentCutout ? (
                <img
                  src={activeImage}
                  alt={`${product.name} · ${angle} view`}
                  className="h-[88%] w-auto max-w-[88%] object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.16)] transition-all duration-300"
                />
              ) : (
                <img
                  src={activeImage}
                  alt={product.name}
                  className="size-full object-cover object-center"
                />
              )}
            </div>

            {(product.backImage || product.sideImage) && (
              <div className="flex items-center justify-center gap-2">
                {(
                  [
                    { key: "front", label: "Front", available: true },
                    {
                      key: "back",
                      label: "Back",
                      available: Boolean(product.backImage),
                    },
                    {
                      key: "side",
                      label: "Side",
                      available: Boolean(product.sideImage),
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

          {/* Complete Product Details & Purchase Controls */}
          <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 lg:p-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-medium tracking-[0.18em] uppercase">
                  {product.brand ?? "Vael Atelier"} · Selected From Hanger
                </span>
                <div className="flex items-center gap-1.5">
                  <Star className="size-3.5 fill-foreground text-foreground" />
                  <span className="font-medium text-foreground tabular-nums">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="tabular-nums">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {product.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl font-semibold tabular-nums">
                  {formatPrice(product.price, product.currency)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-sm text-muted-foreground line-through tabular-nums">
                      {formatPrice(product.compareAtPrice, product.currency)}
                    </span>
                    {discountPct && (
                      <Badge variant="secondary" className="text-[10px] uppercase">
                        {discountPct}% OFF
                      </Badge>
                    )}
                  </>
                )}
                <span className="text-xs text-muted-foreground">
                  Includes atelier packaging · Express dispatch eligible
                </span>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {product.details.map((detail) => (
                  <span
                    key={detail}
                    className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {detail}
                  </span>
                ))}
              </div>

              {/* Colors */}
              <div className="space-y-2 border-t border-border/70 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium tracking-wider uppercase">
                    Available Colors
                  </span>
                  <span className="text-muted-foreground">
                    Selected:{" "}
                    <strong className="text-foreground">{color}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColor(c.name)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                        color === c.name
                          ? "border-foreground bg-foreground text-background shadow-sm"
                          : "border-border bg-background text-foreground hover:border-foreground/45"
                      }`}
                    >
                      <span
                        className="size-3 rounded-full border border-current/25"
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes + Quantity */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="block text-xs font-medium tracking-wider uppercase">
                    Available Sizes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`min-w-10 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                          size === s
                            ? "border-foreground bg-foreground text-background shadow-sm"
                            : "border-border bg-background text-foreground hover:border-foreground/45"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium tracking-wider uppercase">
                    Quantity
                  </span>
                  <div className="inline-flex items-center rounded-full border border-border bg-background">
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
              </div>
            </div>

            {/* Connected Actions */}
            <div className="space-y-2.5 border-t border-border/70 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleAdd}
                  className="min-w-[10.5rem] flex-1 rounded-full px-4"
                >
                  {justAdded ? (
                    <>
                      <Check className="size-4 shrink-0" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="size-4 shrink-0" />
                      <span className="truncate">
                        Add to Cart · {formatPrice(product.price * quantity, product.currency)}
                      </span>
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="default"
                  size="lg"
                  onClick={() => startShopNow(product, size, quantity, color)}
                  className="min-w-[10.5rem] flex-1 rounded-full px-4"
                >
                  <Zap className="size-4 shrink-0" />
                  <span className="truncate">
                    Buy Now · {formatPrice(product.price * quantity, product.currency)}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  aria-label={isSaved ? "Remove from saved" : "Save item"}
                  onClick={() => toggleWishlist(product)}
                  className="shrink-0 rounded-full"
                >
                  <Heart
                    className={`size-4 ${isSaved ? "fill-foreground text-foreground" : ""}`}
                  />
                </Button>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={() => triggerTryOn(product, size, color)}
                className="w-full rounded-full"
              >
                <Sparkles className="size-4" />
                Try Me Out on Runway Model
              </Button>
              <p className="text-[11px] text-muted-foreground">
                {product.fabricCare}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. You May Also Like / Similar Collection Below Selected Product */}
      {similarProducts.length > 0 && (
        <section
          aria-labelledby="similar-collection-heading"
          className="mt-10 space-y-5"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
                Curated Recommendations
              </p>
              <h3
                id="similar-collection-heading"
                className="text-xl font-medium tracking-tight sm:text-2xl"
              >
                You May Also Like · Similar Collection
              </h3>
              <p className="text-xs text-muted-foreground">{similarSubtitle}</p>
            </div>
            <span className="text-xs text-muted-foreground tabular-nums">
              {similarProducts.length} curated matches
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similarProducts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-[0_16px_36px_-22px_rgba(0,0,0,0.24)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectProduct(item);
                    openProduct(item);
                  }}
                  aria-label={`View ${item.name}`}
                  className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-muted/40 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.isTransparentCutout ? (
                    <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.92),rgba(236,233,227,0.75))] p-5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-auto max-w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.14)] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  {item.badge && (
                    <span className="absolute top-3 left-3 rounded-full border border-border/60 bg-background/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase backdrop-blur-md">
                      {item.badge}
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col gap-2.5 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                        {item.category} · {item.styleCategories[0] ?? "Atelier"}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(item);
                          openProduct(item);
                        }}
                        className="truncate text-left text-sm font-medium tracking-tight hover:underline"
                      >
                        {item.name}
                      </button>
                      <p className="truncate text-xs text-muted-foreground">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums">
                      {formatPrice(item.price, item.currency)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="size-2.5 rounded-full border border-foreground/20"
                        style={{ backgroundColor: item.colorHex }}
                        aria-hidden="true"
                      />
                      {item.colorName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-foreground">
                      <Star className="size-3 fill-foreground text-foreground" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onSelectProduct(item);
                        openProduct(item);
                      }}
                      className="w-full rounded-full text-xs"
                    >
                      <Eye className="size-3.5" />
                      View Details
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => triggerTryOn(item)}
                      className="w-full rounded-full text-xs"
                    >
                      <Sparkles className="size-3.5" />
                      Try Me Out
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Matching Outfits & Complementary Pieces */}
      {complementaryProducts.length > 0 && (
        <section
          aria-labelledby="matching-outfit-heading"
          className="mt-10 space-y-5 border-t border-border/60 pt-8"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
                Styled Pairing
              </p>
              <h3
                id="matching-outfit-heading"
                className="text-xl font-medium tracking-tight sm:text-2xl"
              >
                Complete the Outfit · Matching Pieces
              </h3>
              <p className="text-xs text-muted-foreground">
                Complementary bottoms, layers, and outer pieces styled to pair with {product.name}
              </p>
            </div>
            <span className="text-xs text-muted-foreground tabular-nums">
              {complementaryProducts.length} outfit pairings
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {complementaryProducts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-[0_16px_36px_-22px_rgba(0,0,0,0.24)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectProduct(item);
                    openProduct(item);
                  }}
                  aria-label={`View ${item.name}`}
                  className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-muted/40 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.isTransparentCutout ? (
                    <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.92),rgba(236,233,227,0.75))] p-5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-auto max-w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.14)] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </button>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                        {item.brand ?? "Vael Atelier"} · {item.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(item);
                          openProduct(item);
                        }}
                        className="truncate text-left text-sm font-medium tracking-tight hover:underline"
                      >
                        {item.name}
                      </button>
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums">
                      {formatPrice(item.price, item.currency)}
                    </span>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onSelectProduct(item);
                        openProduct(item);
                      }}
                      className="w-full rounded-full text-xs"
                    >
                      <Eye className="size-3.5" />
                      View
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => triggerTryOn(item)}
                      className="w-full rounded-full text-xs"
                    >
                      <Sparkles className="size-3.5" />
                      Try Me Out
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function HeroRailSection() {
  const {
    navigateToCatalog,
    activeStyleCategory,
    setActiveStyleCategory,
    selectedRailOutfitId,
    setSelectedRailOutfitId,
    triggerTryOn,
    startShopNow,
  } = useStore();

  const [inspectedIndex, setInspectedIndex] = React.useState<number | null>(
    null,
  );
  const [hoveredRailIndex, setHoveredRailIndex] = React.useState<number | null>(
    null,
  );
  const [isListening, setIsListening] = React.useState(false);
  const [voiceFeedback, setVoiceFeedback] = React.useState<string | null>(null);
  const recognitionRef = React.useRef<BrowserSpeechRecognition | null>(null);

  const voiceSupported = React.useSyncExternalStore(
    noopSubscribe,
    () => getSpeechConstructor() !== null,
    () => false,
  );

  const categoryProducts = React.useMemo(
    () => getRailItemsForStyle(activeStyleCategory),
    [activeStyleCategory],
  );

  const railGarments: RailGarment[] = React.useMemo(
    () =>
      categoryProducts.map((item) => ({
        id: item.id,
        name: item.name,
        description: `${item.subtitle} · ${formatPrice(item.price, item.currency)}`,
        kind: item.railKind,
        color: item.colorHex,
        image: item.railImage,
        backImage: item.backImage,
        sideImage: item.sideImage,
        tag: item.tag,
        details: item.details,
      })),
    [categoryProducts],
  );

  const activeCategoryMeta = React.useMemo(
    () =>
      STYLE_CATEGORIES.find((c) => c.id === activeStyleCategory) ??
      STYLE_CATEGORIES[0],
    [activeStyleCategory],
  );

  const selectedOutfitProduct: Product = React.useMemo(() => {
    if (selectedRailOutfitId) {
      const foundAnywhere = PRODUCTS.find((p) => p.id === selectedRailOutfitId);
      if (foundAnywhere) return foundAnywhere;
    }
    if (hoveredRailIndex !== null && categoryProducts[hoveredRailIndex]) {
      return categoryProducts[hoveredRailIndex];
    }
    return categoryProducts[0] ?? PRODUCTS[0];
  }, [categoryProducts, hoveredRailIndex, selectedRailOutfitId]);

  const selectStyleCategory = React.useCallback(
    (style: StyleCategory) => {
      setActiveStyleCategory(style);
      setHoveredRailIndex(null);
      const nextList = getRailItemsForStyle(style);
      if (nextList[0]) {
        setSelectedRailOutfitId(nextList[0].id);
      }
    },
    [setActiveStyleCategory, setSelectedRailOutfitId],
  );

  React.useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  const toggleVoiceInput = React.useCallback(() => {
    const SpeechCtor = getSpeechConstructor();
    if (!SpeechCtor) {
      setVoiceFeedback(
        "Voice recognition is not supported in this browser — click any category pill above.",
      );
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? "";
        const matched = matchVoiceToStyleCategory(transcript);
        if (matched) {
          selectStyleCategory(matched);
          setVoiceFeedback(`Matched "${transcript}" → ${matched}`);
        } else {
          setVoiceFeedback(
            `Heard "${transcript}" — say Casual, Formal, Party Wear, Traditional, Sportswear, or Winter Wear.`,
          );
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setVoiceFeedback(
          "Could not capture voice input — check mic permission or click a category pill.",
        );
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setVoiceFeedback(
        "Listening… say Casual, Formal, Party Wear, Traditional, Sportswear, or Winter Wear",
      );
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceFeedback("Unable to start voice recognition in this browser.");
    }
  }, [isListening, selectStyleCategory]);

  const headerSlot = (
    <div className="mt-2 flex w-full max-w-4xl flex-col items-center gap-2.5">
      <div
        role="tablist"
        aria-label="Hanger wardrobe category"
        className="flex flex-wrap items-center justify-center gap-1.5"
      >
        {STYLE_CATEGORIES.map((style) => {
          const isSelected = activeStyleCategory === style.id;
          return (
            <button
              key={style.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setVoiceFeedback(null);
                selectStyleCategory(style.id);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium transition-all duration-200 ${
                isSelected
                  ? "border-foreground bg-foreground text-background shadow-sm"
                  : "border-border bg-background/80 text-muted-foreground hover:border-foreground/45 hover:text-foreground"
              }`}
            >
              <span>{style.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={toggleVoiceInput}
          aria-pressed={isListening}
          title={
            voiceSupported
              ? "Speak a category like Casual, Formal, Party Wear, Traditional, Sportswear, or Winter Wear"
              : "Voice input not supported in this browser"
          }
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 ${
            isListening
              ? "animate-pulse border-foreground bg-foreground text-background"
              : "border-border bg-background/80 text-muted-foreground hover:border-foreground/45 hover:text-foreground"
          }`}
        >
          {isListening ? (
            <MicOff className="size-3.5" />
          ) : (
            <Mic className="size-3.5" />
          )}
          <span>{isListening ? "Listening…" : "Voice"}</span>
        </button>
      </div>

      {voiceFeedback ? (
        <p
          role="status"
          aria-live="polite"
          className="text-[11px] font-medium text-muted-foreground"
        >
          {voiceFeedback}
        </p>
      ) : (
        <p className="text-[11px] text-muted-foreground">
          {activeCategoryMeta.description}
        </p>
      )}
    </div>
  );

  return (
    <div id="top" className="relative scroll-mt-28 pb-4">
      <div key={activeStyleCategory} className="animate-in fade-in duration-300">
        <ClothingRailHero
          items={railGarments}
          hanger="none"
          autoplay
          eyebrow="Maison Vael · Autumn / Winter Edit"
          heading="Tailored essentials you can handle right on the rail."
          headerSlot={headerSlot}
          caption="Brush along the rail, slide a hanger, or click any piece to inspect full details and similar styles below."
          onActiveChange={(idx) => {
            setHoveredRailIndex(idx);
          }}
          onOpenChange={(idx) => {
            setInspectedIndex(idx);
            if (idx !== null && categoryProducts[idx]) {
              setSelectedRailOutfitId(categoryProducts[idx].id);
            }
          }}
          renderDetailActions={(garment, _idx, close) => (
            <RailDetailActions garment={garment} close={close} />
          )}
          action={
            <div className="flex w-full max-w-4xl flex-col items-center gap-4">
              {/* Continuous Outfit Strip (image, name, price, instant select) */}
              <div
                aria-label="Outfits on the hanger"
                className="flex max-w-full items-center gap-2 overflow-x-auto px-2 pb-1"
              >
                {categoryProducts.map((item) => {
                  const isCurrent = selectedOutfitProduct.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedRailOutfitId(item.id)}
                      className={`group flex shrink-0 items-center gap-2.5 rounded-full border px-2.5 py-1 text-left transition-all duration-200 ${
                        isCurrent
                          ? "border-foreground bg-card shadow-sm"
                          : "border-border/70 bg-background/70 hover:border-foreground/40 hover:bg-card"
                      }`}
                    >
                      <span className="size-7 shrink-0 overflow-hidden rounded-full border border-border/60 bg-muted/40">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="size-full object-contain p-0.5"
                        />
                      </span>
                      <span className="max-w-32 truncate text-xs font-medium">
                        {item.name}
                      </span>
                      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                        {formatPrice(item.price, item.currency)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => triggerTryOn(selectedOutfitProduct)}
                  className="rounded-full px-6 shadow-sm"
                >
                  <Sparkles className="size-4" />
                  Try Me Out · {selectedOutfitProduct.name}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => startShopNow(selectedOutfitProduct)}
                  className="rounded-full px-5"
                >
                  <Zap className="size-4" />
                  Buy Now ·{" "}
                  {formatPrice(
                    selectedOutfitProduct.price,
                    selectedOutfitProduct.currency,
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => navigateToCatalog({ category: "All" })}
                  className="rounded-full px-5"
                >
                  Shop the Edit
                  <ArrowDownRight className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={() =>
                    document
                      .getElementById("collections")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="rounded-full px-5"
                >
                  Explore Capsules
                </Button>
                {inspectedIndex !== null && categoryProducts[inspectedIndex] && (
                  <span className="sr-only">
                    Inspecting {categoryProducts[inspectedIndex].name}
                  </span>
                )}
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}

export function HangerShowcaseSection() {
  const {
    activeStyleCategory,
    selectedRailOutfitId,
    setSelectedRailOutfitId,
  } = useStore();

  const categoryProducts = React.useMemo(
    () => getRailItemsForStyle(activeStyleCategory),
    [activeStyleCategory],
  );

  const selectedOutfitProduct: Product = React.useMemo(() => {
    if (selectedRailOutfitId) {
      const foundAnywhere = PRODUCTS.find((p) => p.id === selectedRailOutfitId);
      if (foundAnywhere) return foundAnywhere;
    }
    return categoryProducts[0] ?? PRODUCTS[0];
  }, [categoryProducts, selectedRailOutfitId]);

  return (
    <section
      aria-label="Selected hanger piece and similar collection"
      className="border-b border-border/60"
    >
      <SelectedProductShowcase
        key={selectedOutfitProduct.id}
        product={selectedOutfitProduct}
        onSelectProduct={(next) => {
          setSelectedRailOutfitId(next.id);
        }}
      />
    </section>
  );
}
