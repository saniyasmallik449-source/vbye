import type { RailGarment } from "@/components/ui/product-rail-gallery";

export type ProductCategory = "Tops" | "Shirts" | "Jeans" | "Dresses" | "Jackets";

export type ProductDepartment = "Women" | "Men" | "Unisex";

export type ProductSubCategory =
  | "Oversized T-Shirts"
  | "Baby & Graphic Tees"
  | "Crop & Fitted Tops"
  | "Shirts & Formal Tops"
  | "Dresses & Party Wear"
  | "Co-ord Sets"
  | "Jeans & Baggy Pants"
  | "Cargo Pants & Trousers"
  | "Skirts & Shorts"
  | "Kurtis & Ethnic Wear"
  | "Hoodies & Sweatshirts"
  | "Jackets & Winter Wear";

export type StyleCategory =
  | "All"
  | "Casual"
  | "Formal"
  | "Party Wear"
  | "Traditional"
  | "Sportswear"
  | "Winter Wear";

export type ActiveStyleCategory = Exclude<StyleCategory, "All">;

export interface StyleCategoryMeta {
  id: StyleCategory;
  label: string;
  description: string;
  keywords: string[];
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type ProductSilhouette =
  | "tee"
  | "oversized-tee"
  | "polo"
  | "formal-shirt"
  | "knit"
  | "hoodie"
  | "dress"
  | "jacket"
  | "coat"
  | "denim"
  | "kurta"
  | "active";

export type ProductFit = "regular" | "oversized" | "relaxed" | "tailored";

export type CollectionId =
  | "monolith"
  | "atelier-denim"
  | "evening-drape"
  | "transitional-outerwear";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  department?: ProductDepartment;
  subCategory?: ProductSubCategory;
  subtitle: string;
  category: ProductCategory;
  styleCategories: ActiveStyleCategory[];
  silhouette?: ProductSilhouette;
  fit?: ProductFit;
  price: number;
  compareAtPrice?: number;
  currency?: "$" | "₹";
  tag: string;
  colorName: string;
  colorHex: string;
  colors?: ProductColor[];
  sizes: string[];
  description: string;
  details: string[];
  fabricCare: string;
  image: string;
  railImage?: string;
  backImage?: string;
  sideImage?: string;
  isTransparentCutout?: boolean;
  railKind?: RailGarment["kind"];
  isTrending?: boolean;
  isNewArrival?: boolean;
  onRail?: boolean;
  featuredOnDefaultRail?: boolean;
  recommendedRunwayLook?: number;
  collectionId: CollectionId;
  badge?: string;
  rating: number;
  reviewCount: number;
}

export interface Collection {
  id: CollectionId;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  categoryFilter?: ProductCategory;
  pieceCount: number;
}

export interface CategoryTile {
  id: ProductCategory;
  label: string;
  description: string;
  image: string;
  isCutout?: boolean;
  countLabel: string;
}
