"use client";

import * as React from "react";
import { ArrowDownRight, Eye, ShoppingBag, Zap } from "lucide-react";
import ClothingRailHero, {
  type RailGarment,
} from "@/components/ui/product-rail-gallery";
import { PRODUCTS, RAIL_ITEMS } from "@/data/products";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";

function RailDetailActions({
  garment,
  close,
}: {
  garment: RailGarment;
  close: () => void;
}) {
  const { addToCart, openProduct, startShopNow } = useStore();
  const product = React.useMemo(
    () => PRODUCTS.find((p) => p.id === garment.id) ?? PRODUCTS[0],
    [garment.id],
  );
  const [size, setSize] = React.useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M",
  );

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
          ${product.price}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addToCart(product, size, 1)}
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
            openProduct(product);
          }}
          className="rounded-full px-4"
        >
          <Eye className="size-3.5" />
          View Product
        </Button>

        <Button
          type="button"
          variant="default"
          size="sm"
          onClick={() => {
            close();
            startShopNow(product, size);
          }}
          className="rounded-full px-4"
        >
          <Zap className="size-3.5" />
          Shop Now
        </Button>
      </div>
    </div>
  );
}

export function HeroRailSection() {
  const { navigateToCatalog } = useStore();
  const [inspectedIndex, setInspectedIndex] = React.useState<number | null>(
    null,
  );

  const railGarments: RailGarment[] = React.useMemo(
    () =>
      RAIL_ITEMS.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        kind: item.railKind,
        color: item.colorHex,
        image: item.image,
        backImage: item.backImage,
        sideImage: item.sideImage,
        tag: item.tag,
        details: item.details,
      })),
    [],
  );

  return (
    <div id="top" className="relative border-b border-border/60">
      <ClothingRailHero
        items={railGarments}
        hanger="none"
        autoplay
        eyebrow="Maison Vael · Autumn / Winter Edit"
        heading="Tailored essentials you can handle right on the rail."
        caption="Brush along the rail, slide a hanger, or lift any piece to inspect front, back, and fabric details."
        onOpenChange={(idx) => setInspectedIndex(idx)}
        renderDetailActions={(garment, _idx, close) => (
          <RailDetailActions garment={garment} close={close} />
        )}
        action={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              size="lg"
              onClick={() => navigateToCatalog({ category: "All" })}
              className="rounded-full px-6 shadow-sm"
            >
              Shop the Edit
              <ArrowDownRight className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() =>
                document
                  .getElementById("collections")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full px-6"
            >
              Explore Capsules
            </Button>
            {inspectedIndex !== null && RAIL_ITEMS[inspectedIndex] && (
              <span className="sr-only">
                Inspecting {RAIL_ITEMS[inspectedIndex].name}
              </span>
            )}
          </div>
        }
      />
    </div>
  );
}
