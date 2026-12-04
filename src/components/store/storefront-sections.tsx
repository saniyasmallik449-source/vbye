"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_TILES,
  FEATURED_COLLECTIONS,
  getCatalogFilterOptions,
  MEN_SUBCATEGORIES,
  PRODUCTS,
  WOMEN_SUBCATEGORIES,
  type ProductCategory,
  type ProductDepartment,
  type ProductSubCategory,
} from "@/data/products";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/store/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

type SortMode = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

export function StorefrontSections() {
  const {
    activeCategory,
    setActiveCategory,
    activeStyleCategory,
    setActiveStyleCategory,
    activeCollection,
    setActiveCollection,
    searchQuery,
    setSearchQuery,
    navigateToCatalog,
  } = useStore();

  const [sortBy, setSortBy] = React.useState<SortMode>("featured");
  const [maxPrice, setMaxPrice] = React.useState<number>(450);
  const [department, setDepartment] = React.useState<ProductDepartment | "All">(
    "All",
  );
  const [subCategory, setSubCategory] = React.useState<
    ProductSubCategory | "All"
  >("All");
  const [selectedSize, setSelectedSize] = React.useState<string>("All");
  const [selectedColor, setSelectedColor] = React.useState<string>("All");
  const [selectedBrand, setSelectedBrand] = React.useState<string>("All");
  const [newsletterEmail, setNewsletterEmail] = React.useState("");
  const [newsletterJoined, setNewsletterJoined] = React.useState(false);

  const filterOptions = React.useMemo(() => getCatalogFilterOptions(), []);

  const visibleSubCategories = React.useMemo(() => {
    const base =
      department === "Men" ? MEN_SUBCATEGORIES : WOMEN_SUBCATEGORIES;
    return base.filter((sc) => (filterOptions.subCatCounts.get(sc) ?? 0) > 0);
  }, [department, filterOptions]);

  const trendingProducts = React.useMemo(
    () => PRODUCTS.filter((p) => p.isTrending).slice(0, 4),
    [],
  );

  const newArrivalProducts = React.useMemo(
    () => PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4),
    [],
  );

  const filteredProducts = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (department !== "All") {
        const dept = p.department ?? "Unisex";
        if (dept !== department && dept !== "Unisex") return false;
      }
      if (activeCategory !== "All" && p.category !== activeCategory) {
        return false;
      }
      if (subCategory !== "All" && p.subCategory !== subCategory) {
        return false;
      }
      if (
        activeStyleCategory !== "All" &&
        !p.styleCategories.includes(activeStyleCategory)
      ) {
        return false;
      }
      if (activeCollection !== "all" && p.collectionId !== activeCollection) {
        return false;
      }
      if (selectedBrand !== "All" && (p.brand ?? "Vael Atelier") !== selectedBrand) {
        return false;
      }
      if (selectedSize !== "All" && !p.sizes.includes(selectedSize)) {
        return false;
      }
      if (selectedColor !== "All") {
        const prodColors = p.colors?.length
          ? p.colors.map((c) => c.name)
          : [p.colorName];
        if (!prodColors.includes(selectedColor)) return false;
      }
      const effectiveMaxPrice =
        p.currency === "₹"
          ? maxPrice >= 450
            ? Infinity
            : maxPrice * 10
          : maxPrice;
      if (p.price > effectiveMaxPrice) {
        return false;
      }
      if (q) {
        const haystack = [
          p.name,
          p.brand ?? "Vael Atelier",
          p.subtitle,
          p.category,
          p.subCategory ?? "",
          ...p.styleCategories,
          p.colorName,
          p.description,
          ...p.details,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "newest") {
      sorted.sort(
        (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)),
      );
    } else if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [
    department,
    activeCategory,
    subCategory,
    activeStyleCategory,
    activeCollection,
    selectedBrand,
    selectedSize,
    selectedColor,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const activeCollectionObj = FEATURED_COLLECTIONS.find(
    (c) => c.id === activeCollection,
  );

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterJoined(true);
    setNewsletterEmail("");
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 py-16 sm:px-6 lg:gap-24 lg:px-8">
      {/* 1. Categories */}
      <section id="categories" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Wardrobe Architecture
            </p>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              Shop by Category
            </h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigateToCatalog({ category: "All" })}
            className="w-fit rounded-full text-xs"
          >
            View all {PRODUCTS.length} pieces
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() =>
                navigateToCatalog({ category: tile.id, collection: "all" })
              }
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-md"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/40">
                {tile.isCutout ? (
                  <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_50%_25%,rgba(255,255,255,0.9),rgba(235,232,226,0.8))] p-6 dark:bg-[radial-gradient(circle_at_50%_25%,rgba(45,45,48,0.9),rgba(24,24,27,0.95))]">
                    <img
                      src={tile.image}
                      alt={tile.label}
                      className="h-full w-auto max-w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.14)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <img
                    src={tile.image}
                    alt={tile.label}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <span className="absolute top-3 right-3 inline-flex size-7 items-center justify-center rounded-full border border-border/70 bg-background/85 text-foreground backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
              <div className="space-y-1 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium">{tile.label}</h3>
                  <span className="text-[11px] text-muted-foreground">
                    {tile.countLabel}
                  </span>
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {tile.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Trending Products */}
      <section id="trending" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Most Requested
            </p>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              Trending Products
            </h2>
          </div>
          <p className="max-w-[42ch] text-xs leading-relaxed text-muted-foreground sm:text-right">
            Signature weights, Italian gabardine, and shuttle-loomed Japanese
            denim favored by our studio clientele this month.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. Featured Collections */}
      <section id="collections" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Editorial Capsules
            </p>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              Featured Collections
            </h2>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigateToCatalog({ collection: "all", category: "All" })}
            className="w-fit rounded-full text-xs"
          >
            Browse Full Archive
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_COLLECTIONS.map((col, idx) => (
            <article
              key={col.id}
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl border border-border/70 bg-zinc-900 text-white"
            >
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 size-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
              />
              <div className="relative z-10 flex flex-col gap-3 p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-white/75 uppercase">
                    {col.eyebrow}
                  </span>
                  <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] backdrop-blur-md">
                    {col.pieceCount} pieces
                  </span>
                </div>
                <h3 className="text-2xl font-medium tracking-tight">
                  {col.title}
                </h3>
                <p className="max-w-[44ch] text-xs leading-relaxed text-white/80 sm:text-sm">
                  {col.description}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalog({
                        collection: col.id,
                        category: "All",
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition-transform duration-200 hover:translate-x-0.5"
                  >
                    Explore Capsule {String(idx + 1).padStart(2, "0")}
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. New Arrivals */}
      <section id="new-arrivals" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Just Landed
            </p>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              New Arrivals
            </h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigateToCatalog({ category: "All" })}
            className="w-fit rounded-full text-xs"
          >
            Shop all arrivals
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Separator />

      {/* 5. Complete Catalog with Search & Filtering */}
      <section id="catalog" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
              Full Archive
            </p>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              The Complete Collection
            </h2>
          </div>

          {/* Search + Sort + Price Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tops, denim, silk..."
                aria-label="Search products"
                className="h-9 rounded-full pl-9 pr-8 text-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <label className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">Max</span>
              <input
                type="range"
                min={60}
                max={450}
                step={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum price filter"
                className="w-20 accent-foreground"
              />
              <span className="min-w-9 font-medium tabular-nums">
                {maxPrice >= 450 ? "All" : `$${maxPrice}`}
              </span>
            </label>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="h-9 rounded-full border border-border bg-card px-3.5 py-0 text-xs leading-none font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Women's / Men's Collection + Size / Color / Brand Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/60 p-3">
          <div
            role="tablist"
            aria-label="Collection department"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(["All", "Women", "Men"] as const).map((dept) => {
              const active = department === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setDepartment(dept);
                    setSubCategory("All");
                  }}
                  className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  {dept === "All" ? "All Collections" : `${dept}'s`}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by brand"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="h-8 rounded-full border border-border bg-background px-3 py-0 text-xs leading-none font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="All">Brand: All</option>
              {filterOptions.brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by size"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="h-8 rounded-full border border-border bg-background px-3 py-0 text-xs leading-none font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="All">Size: All</option>
              {filterOptions.sizes.map((s) => (
                <option key={s} value={s}>
                  Size {s}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by colour"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="h-8 rounded-full border border-border bg-background px-3 py-0 text-xs leading-none font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="All">Colour: All</option>
              {filterOptions.colors.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subcategory Silhouette Pills */}
        {visibleSubCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubCategory("All")}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                subCategory === "All"
                  ? "border-foreground bg-muted text-foreground"
                  : "border-border/70 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              All Trends
            </button>
            {visibleSubCategories.map((sc) => {
              const active = subCategory === sc;
              const scCount = filterOptions.subCatCounts.get(sc) ?? 0;
              return (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setSubCategory(sc)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border/70 bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  <span>{sc}</span>
                  <span
                    className={`text-[10px] tabular-nums ${active ? "text-background/75" : "text-muted-foreground"}`}
                  >
                    {scCount}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Category Tabs & Active Collection Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(["All", ...CATEGORIES] as const).map((cat) => {
              const selected = activeCategory === cat;
              const count =
                cat === "All"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() =>
                    setActiveCategory(cat as ProductCategory | "All")
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] tabular-nums ${selected ? "text-background/75" : "text-muted-foreground"}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {activeStyleCategory !== "All" && (
              <Badge
                variant="secondary"
                className="gap-1.5 rounded-full px-3 py-1 text-xs"
              >
                <span>Style: {activeStyleCategory}</span>
                <button
                  type="button"
                  aria-label="Clear style filter"
                  onClick={() => setActiveStyleCategory("All")}
                  className="hover:text-foreground"
                >
                  <X className="size-3" />
                </button>
              </Badge>
            )}
            {activeCollectionObj && (
              <Badge
                variant="secondary"
                className="gap-1.5 rounded-full px-3 py-1 text-xs"
              >
                <span>Capsule: {activeCollectionObj.title}</span>
                <button
                  type="button"
                  aria-label="Clear capsule filter"
                  onClick={() => setActiveCollection("all")}
                  className="hover:text-foreground"
                >
                  <X className="size-3" />
                </button>
              </Badge>
            )}
            <span className="text-xs text-muted-foreground tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} pieces
            </span>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-border py-16 text-center">
            <p className="text-base font-medium">
              No garments match your current filters
            </p>
            <p className="max-w-[36ch] text-xs text-muted-foreground">
              Try clearing your search term or resetting the category and price
              sliders.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setDepartment("All");
                setSubCategory("All");
                setSelectedBrand("All");
                setSelectedSize("All");
                setSelectedColor("All");
                setActiveCategory("All");
                setActiveStyleCategory("All");
                setActiveCollection("all");
                setSearchQuery("");
                setMaxPrice(450);
              }}
              className="rounded-full"
            >
              Reset all filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 6. Atelier Pillars & Newsletter */}
      <section className="overflow-hidden rounded-3xl border border-border/80 bg-card p-6 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium tracking-[0.18em] uppercase text-muted-foreground">
              <Sparkles className="size-3" />
              Maison Vael Craft Standard
            </div>
            <h2 className="text-balance text-2xl font-medium tracking-tight sm:text-3xl">
              Mill-traceable fabrics, architectural drape, and small-batch
              construction.
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold">240–400 gsm Cotton</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Long-staple organic yarns knitted for structure without bulk.
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold">Okayama Selvedge</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Shuttle-loomed indigo denim finished with chain-stitched hems.
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold">30-Day Atelier Care</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Complimentary repairs, exchanges, and express returns.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6">
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
              Private Dispatch
            </p>
            <h3 className="mt-1.5 text-lg font-medium">
              Early access to numbered capsules
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Receive lookbook previews and restock notes before public release.
            </p>
            {newsletterJoined ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-muted/40 p-3 text-xs font-medium">
                <Check className="size-4" />
                You are on the Maison Vael private dispatch list.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-4 flex flex-col gap-2 sm:flex-row"
              >
                <Input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@domain.com"
                  aria-label="Newsletter email"
                  className="rounded-full"
                />
                <Button type="submit" className="rounded-full px-5">
                  Join
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/70 pt-10 pb-6 text-xs text-muted-foreground">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-[0.22em] text-foreground uppercase">
              Maison Vael
            </p>
            <p className="max-w-[28ch] leading-relaxed">
              Contemporary garments designed in Paris and Kyoto with a focus on
              tactile weight and longevity.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-foreground">Categories</p>
            <ul className="space-y-1.5">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => navigateToCatalog({ category: cat })}
                    className="hover:text-foreground"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-foreground">Capsules</p>
            <ul className="space-y-1.5">
              {FEATURED_COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToCatalog({
                        collection: col.id,
                        category: "All",
                      })
                    }
                    className="hover:text-foreground"
                  >
                    {col.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-foreground">Client Care</p>
            <ul className="space-y-1.5">
              <li>Complimentary Shipping over $150</li>
              <li>30-Day Returns & Exchanges</li>
              <li>Atelier Sizing & Fit Guide</li>
              <li>concierge@maisonvael.example</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border/50 pt-6 sm:flex-row">
          <p>© 2026 Maison Vael Atelier. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & shadcn/ui</p>
        </div>
      </footer>
    </div>
  );
}
