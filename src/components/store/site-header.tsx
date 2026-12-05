"use client";

import * as React from "react";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { CATEGORIES, type ProductCategory } from "@/data/products";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const {
    cartCount,
    setCartOpen,
    wishlist,
    activeCategory,
    searchQuery,
    setSearchQuery,
    navigateToCatalog,
  } = useStore();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToCatalog({ search: searchQuery });
    setSearchOpen(false);
  };

  const handleCategoryClick = (category: ProductCategory | "All") => {
    navigateToCatalog({ category, collection: "all" });
    setMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="shopify-section-group-header-group sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="border-b border-border/50 bg-foreground px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.18em] text-background uppercase">
        Complimentary express shipping over $150 · Autumn / Winter Edit
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile menu + Brand */}
        <div className="flex items-center gap-3">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[84vw] max-w-sm">
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="text-base tracking-[0.22em] uppercase">
                  Maison Vael
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 px-4 py-4">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search garments..."
                    className="pl-9"
                  />
                </form>

                <div className="space-y-2">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                    Categories
                  </p>
                  <nav className="flex flex-col gap-1">
                    {(["All", ...CATEGORIES] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleCategoryClick(cat)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          activeCategory === cat
                            ? "bg-foreground text-background font-medium"
                            : "text-foreground/80 hover:bg-muted"
                        }`}
                      >
                        <span>{cat}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="space-y-2 border-t border-border pt-4">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                    Explore
                  </p>
                  <div className="flex flex-col gap-1 text-sm">
                    <button
                      type="button"
                      onClick={() => scrollToSection("top")}
                      className="rounded-lg px-3 py-2 text-left text-foreground/80 hover:bg-muted"
                    >
                      Smart Clothing Hanger
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("runway")}
                      className="rounded-lg px-3 py-2 text-left text-foreground/80 hover:bg-muted"
                    >
                      Runway · Try the Look
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("hanger-spotlight")}
                      className="rounded-lg px-3 py-2 text-left text-foreground/80 hover:bg-muted"
                    >
                      Selected Hanger Piece
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("trending")}
                      className="rounded-lg px-3 py-2 text-left text-foreground/80 hover:bg-muted"
                    >
                      Trending Products
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("collections")}
                      className="rounded-lg px-3 py-2 text-left text-foreground/80 hover:bg-muted"
                    >
                      Featured Collections
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection("new-arrivals")}
                      className="rounded-lg px-3 py-2 text-left text-foreground/80 hover:bg-muted"
                    >
                      New Arrivals
                    </button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.26em] text-foreground uppercase transition-opacity hover:opacity-75"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-full border border-foreground/20 text-[10px] font-bold tracking-normal">
              MV
            </span>
            <span>Maison Vael</span>
          </a>
        </div>

        {/* Center: Desktop Category Navigation */}
        <nav
          aria-label="Primary categories"
          className="hidden items-center gap-1 lg:flex"
        >
          {(["All", ...CATEGORIES] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="mx-1.5 h-3.5 w-px bg-border" aria-hidden="true" />
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Hanger
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("runway")}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Runway
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("collections")}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Collections
          </button>
        </nav>

        {/* Right: Search, Saved, Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {searchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              className="hidden items-center gap-1.5 sm:flex"
            >
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  ref={inputRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pieces..."
                  className="h-8 w-44 rounded-full pl-8 text-xs md:w-56"
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X className="size-3.5" />
              </Button>
            </form>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Search catalog"
              onClick={() => setSearchOpen(true)}
              className="rounded-full"
            >
              <Search className="size-4" />
            </Button>
          )}

          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`Saved items (${wishlist.length})`}
            onClick={() => navigateToCatalog({ category: "All" })}
            className="hidden rounded-full px-2.5 sm:inline-flex"
          >
            <Heart
              className={`size-4 ${wishlist.length > 0 ? "fill-foreground text-foreground" : ""}`}
            />
            <span className="text-xs tabular-nums">{wishlist.length}</span>
          </Button>

          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => setCartOpen(true)}
            className="rounded-full px-3.5"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="size-3.5" />
            <span className="text-xs font-medium">Bag</span>
            <span className="ml-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-background/20 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums">
              {cartCount}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
