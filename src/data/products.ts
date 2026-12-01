import type { RailGarment } from "@/components/ui/product-rail-gallery";

export type ProductCategory = "Tops" | "Shirts" | "Jeans" | "Dresses" | "Jackets";

export type CollectionId =
  | "monolith"
  | "atelier-denim"
  | "evening-drape"
  | "transitional-outerwear";

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  tag: string;
  colorName: string;
  colorHex: string;
  sizes: string[];
  description: string;
  details: string[];
  fabricCare: string;
  image: string;
  backImage?: string;
  sideImage?: string;
  isTransparentCutout?: boolean;
  railKind?: RailGarment["kind"];
  isTrending?: boolean;
  isNewArrival?: boolean;
  onRail?: boolean;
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

export const CATEGORIES: ProductCategory[] = [
  "Tops",
  "Shirts",
  "Jeans",
  "Dresses",
  "Jackets",
];

export const PRODUCTS: Product[] = [
  {
    id: "bone-tee",
    slug: "heavyweight-tee-bone",
    name: "Heavyweight Tee · Bone",
    subtitle: "240 gsm organic combed cotton",
    category: "Tops",
    price: 48,
    tag: "$48",
    colorName: "Bone",
    colorHex: "#EFEBE2",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "240 gsm organic cotton jersey with a structured ribbed collar and tonal DHxWHY chest embroidery.",
    details: ["240 gsm jersey", "Regular fit", "Tonal embroidery", "Pre-shrunk"],
    fabricCare: "100% Organic Cotton · Machine wash cold inside out, dry flat.",
    image:
      "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed.webp",
    isTransparentCutout: true,
    railKind: "tee",
    isTrending: true,
    onRail: true,
    collectionId: "monolith",
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: "cc-graphic",
    slug: "graphic-tee-ccgather",
    name: "Graphic Tee · CCgather",
    subtitle: "Heavyweight jet-black jersey",
    category: "Tops",
    price: 52,
    tag: "$52",
    colorName: "Obsidian",
    colorHex: "#101214",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Deep black 240 gsm cotton tee finished with crisp water-based CCgather typography front and back.",
    details: ["240 gsm", "Regular fit", "Screen print", "Dropped rib collar"],
    fabricCare: "100% Combed Cotton · Cold gentle wash, do not iron print.",
    image:
      "https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/fe/fec6f7e96b198cc5b9aad333ca2c4c10968a746d87f6dc11d9c118607b509058.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/b3/b3b6984ea94b8b8cd19fb15387e89dca457ac0f947115c2a54a33217e4fb4571.webp",
    isTransparentCutout: true,
    railKind: "tee",
    isNewArrival: true,
    onRail: true,
    collectionId: "monolith",
    badge: "New Drop",
    rating: 4.8,
    reviewCount: 84,
  },
  {
    id: "oxford-sky",
    slug: "oxford-shirt-sky",
    name: "Oxford Shirt · Sky",
    subtitle: "Brushed Japanese oxford weave",
    category: "Shirts",
    price: 74,
    tag: "$74",
    colorName: "Pale Sky",
    colorHex: "#A3D3EB",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Pale sky oxford button-down tailored with mother-of-pearl buttons, single chest pocket, and micro embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket", "Box pleat back"],
    fabricCare: "100% Cotton Oxford · Machine wash warm, steam press.",
    image:
      "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/9b/9be14e5dce879756775677e2d82dadc2ad9a1690b7df2f82de360cb3600d0ee5.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/59/5984d5ca60fd1aeee7e688ec33c2219a1c537fcde90d2accab813c13985f8632.webp",
    isTransparentCutout: true,
    railKind: "shirt",
    isTrending: true,
    onRail: true,
    collectionId: "monolith",
    badge: "Atelier Pick",
    rating: 4.9,
    reviewCount: 96,
  },
  {
    id: "cardigan-olive",
    slug: "knit-cardigan-olive",
    name: "Knit Cardigan · Olive",
    subtitle: "Lofty Australian lambswool",
    category: "Tops",
    price: 96,
    compareAtPrice: 118,
    tag: "$96",
    colorName: "Olive Moss",
    colorHex: "#758151",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Chunky olive lambswool cardigan knitted in a dense 5-gauge rib with turned walnut buttons.",
    details: ["100% Lambswool", "Wooden buttons", "Relaxed V-neck", "Ribbed cuffs"],
    fabricCare: "100% Extra-Fine Lambswool · Hand wash cold, dry flat.",
    image:
      "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d.webp",
    isTransparentCutout: true,
    railKind: "knit",
    isTrending: true,
    onRail: true,
    collectionId: "transitional-outerwear",
    badge: "Limited",
    rating: 4.9,
    reviewCount: 61,
  },
  {
    id: "hoodie-heather",
    slug: "hoodie-maestiq",
    name: "Hoodie · Maestiq",
    subtitle: "400 gsm brushed loopback fleece",
    category: "Tops",
    price: 88,
    tag: "$88",
    colorName: "Heather Ash",
    colorHex: "#A0A5AB",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Heavyweight heather fleece hoodie with a double-lined architectural hood, kangaroo pocket, and tonal chest mark.",
    details: ["400 gsm fleece", "Double-lined hood", "Kangaroo pocket", "Chest print"],
    fabricCare: "85% Organic Cotton, 15% Recycled Poly · Wash cold.",
    image:
      "https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce.webp",
    isTransparentCutout: true,
    railKind: "hoodie",
    isNewArrival: true,
    onRail: true,
    collectionId: "monolith",
    rating: 4.8,
    reviewCount: 112,
  },
  {
    id: "sweat-lilac",
    slug: "crewneck-sweatshirt-lilac",
    name: "Crewneck Sweatshirt · Lilac",
    subtitle: "Garment-dyed 400 gsm fleece",
    category: "Tops",
    price: 78,
    tag: "$78",
    colorName: "Muted Lilac",
    colorHex: "#CCB2E0",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Soft garment-dyed lilac crewneck crafted from loopback cotton fleece with raised puff typography.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print", "Garment-dyed"],
    fabricCare: "100% Cotton · Wash separately on cold cycle.",
    image:
      "https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/b9/b9214a6e009ce4b3044595a51ea010c299135bab5b26775c43d7175c86e77898.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/59/591872e42b483c43c1cd08a3ac4d7d40c0b5fa2bc585a36096faded2e696e84e.webp",
    isTransparentCutout: true,
    railKind: "knit",
    isNewArrival: true,
    onRail: true,
    collectionId: "monolith",
    badge: "New Season",
    rating: 4.7,
    reviewCount: 47,
  },
  {
    id: "polo-forest",
    slug: "pique-polo-forest",
    name: "Piqué Polo · Forest",
    subtitle: "Breathable honeycomb cotton knit",
    category: "Shirts",
    price: 62,
    tag: "$62",
    colorName: "Forest Pine",
    colorHex: "#185B37",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Tailored forest green piqué polo featuring a flat-knit collar, two-button placket, and bone chest embroidery.",
    details: ["Piqué knit", "Two-button placket", "Embroidered", "Side hem vents"],
    fabricCare: "100% Combed Cotton · Machine wash cold, hang dry.",
    image:
      "https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1b6e33cc54c6e35637374736a16894.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/e0/e095182b1a7f04e600c5662aa871b4c055c294b152586817d84e312c22f744cf.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/00/005a8e10be234bc40917f3153208b8196ba1610c53c987e39942da1f4a7cd808.webp",
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    collectionId: "monolith",
    rating: 4.8,
    reviewCount: 53,
  },
  {
    id: "henley-brick",
    slug: "henley-brick",
    name: "Henley · Brick",
    subtitle: "Enzyme-washed slub cotton",
    category: "Shirts",
    price: 56,
    tag: "$56",
    colorName: "Dusty Brick",
    colorHex: "#B05139",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Worn-in dusty brick henley cut from textured slub cotton with a three-button corozo placket.",
    details: ["Slub cotton", "Three buttons", "Long sleeve", "Enzyme washed"],
    fabricCare: "100% Organic Slub Cotton · Machine wash cold.",
    image:
      "https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e.webp",
    isTransparentCutout: true,
    railKind: "knit",
    onRail: true,
    collectionId: "transitional-outerwear",
    rating: 4.6,
    reviewCount: 39,
  },
  {
    id: "breton",
    slug: "breton-long-sleeve",
    name: "Breton Long Sleeve",
    subtitle: "Yarn-dyed heavyweight stripe",
    category: "Tops",
    price: 58,
    tag: "$58",
    colorName: "Ink & Bone",
    colorHex: "#E4DFD3",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Architectural boat-neck Breton marinière knitted from crisp 220 gsm combed yarn in ink and warm bone.",
    details: ["220 gsm", "Boat neck", "Long sleeve", "Yarn-dyed stripe"],
    fabricCare: "100% Cotton · Machine wash cold, reshape while damp.",
    image:
      "https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c.webp",
    isTransparentCutout: true,
    railKind: "knit",
    isTrending: true,
    onRail: true,
    collectionId: "monolith",
    rating: 4.9,
    reviewCount: 74,
  },
  {
    id: "oversized-ochre",
    slug: "oversized-tee-ccgather",
    name: "Oversized Tee · Ochre",
    subtitle: "Boxy drop-shoulder silhouette",
    category: "Tops",
    price: 52,
    tag: "$52",
    colorName: "Warm Ochre",
    colorHex: "#DE9C31",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Sun-washed ochre boxy tee with dropped shoulders, subtle chest stamp, and oversized back typography.",
    details: ["Oversized", "Dropped shoulder", "Back print", "260 gsm"],
    fabricCare: "100% Organic Cotton · Cold wash inside out.",
    image:
      "https://cdn.21st.dev/assets/mirror/72/7208c811f54e123dd7b1a5c1c3926f43ca832f6c4c20c45de10671ffd544409d.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/d3/d356989b7bc741c5cfc934cac34983dfb24d5d6a6b6e7b8b7f6b27cd3eceae69.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/bf/bf94beeafb21f9cb21aa45057a67dc8a2e23ba95c7ac0f79dd27ba3ce4a1230c.webp",
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    collectionId: "monolith",
    rating: 4.8,
    reviewCount: 66,
  },
  {
    id: "selvedge-jeans",
    slug: "raw-selvedge-straight-jeans",
    name: "Selvedge Straight Jeans",
    subtitle: "13.5 oz Japanese indigo denim",
    category: "Jeans",
    price: 148,
    tag: "$148",
    colorName: "Raw Indigo",
    colorHex: "#24344D",
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Cut from shuttle-loomed 13.5 oz Okayama selvedge denim with a mid-high rise, clean straight leg, and custom copper rivets.",
    details: ["13.5 oz selvedge", "Straight leg", "Button fly", "Chain-stitched hem"],
    fabricCare: "100% Cotton Selvedge · Spot clean or cold soak sparingly.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    isTrending: true,
    isNewArrival: true,
    collectionId: "atelier-denim",
    badge: "Japanese Denim",
    rating: 4.9,
    reviewCount: 91,
  },
  {
    id: "relaxed-indigo-jeans",
    slug: "vintage-relaxed-denim",
    name: "Vintage Relaxed Jeans",
    subtitle: "Stone-washed 12 oz organic denim",
    category: "Jeans",
    price: 132,
    compareAtPrice: 155,
    tag: "$132",
    colorName: "Washed Slate",
    colorHex: "#5B7490",
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Easy wide-straight silhouette rinsed in low-impact ozone wash for lived-in softness from the first wear.",
    details: ["12 oz organic denim", "Relaxed leg", "Five-pocket", "Ozone washed"],
    fabricCare: "100% Organic Cotton · Machine wash cold, line dry.",
    image:
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80",
    collectionId: "atelier-denim",
    rating: 4.7,
    reviewCount: 58,
  },
  {
    id: "sculpted-silk-dress",
    slug: "draped-silk-evening-dress",
    name: "Draped Silk Evening Dress",
    subtitle: "Bias-cut mulberry liquid satin",
    category: "Dresses",
    price: 265,
    tag: "$265",
    colorName: "Champagne Silver",
    colorHex: "#C9C5BE",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Fluid bias-cut silhouette that skims the form with a sculpted cowl neckline and luminous floor-grazing drape.",
    details: ["100% Mulberry silk", "Bias cut", "French seams", "Concealed side zip"],
    fabricCare: "100% Silk Satin · Specialist dry clean only.",
    image:
      "https://images.unsplash.com/photo-1599672825864-9f44ebac59d1?auto=format&fit=crop&w=900&q=80",
    isTrending: true,
    isNewArrival: true,
    collectionId: "evening-drape",
    badge: "Atelier Capsule",
    rating: 5.0,
    reviewCount: 42,
  },
  {
    id: "atelier-midi-dress",
    slug: "structured-atelier-dress",
    name: "Structured Atelier Dress",
    subtitle: "Architectural wool-silk blend",
    category: "Dresses",
    price: 220,
    tag: "$220",
    colorName: "Noir",
    colorHex: "#19191B",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Minimalist column silhouette tailored from fine Italian wool-silk crepe with clean darting and subtle movement.",
    details: ["Wool-silk crepe", "Midi length", "Full cupro lining", "Tailored waist"],
    fabricCare: "72% Virgin Wool, 28% Silk · Dry clean only.",
    image:
      "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&w=900&q=80",
    collectionId: "evening-drape",
    rating: 4.9,
    reviewCount: 34,
  },
  {
    id: "belted-trench-coat",
    slug: "belted-gabardine-trench",
    name: "Belted Gabardine Trench",
    subtitle: "Water-repellent cotton twill",
    category: "Jackets",
    price: 295,
    tag: "$295",
    colorName: "Warm Camel",
    colorHex: "#B5946B",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Signature storm-flapped trench cut in tightly woven Italian cotton gabardine with horn buttons and adjustable cuff tabs.",
    details: ["Water-repellent twill", "Horn buttons", "Raglan sleeve", "Detachable belt"],
    fabricCare: "100% Combed Cotton Gabardine · Dry clean recommended.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    isTrending: true,
    isNewArrival: true,
    collectionId: "transitional-outerwear",
    badge: "Iconic",
    rating: 4.9,
    reviewCount: 109,
  },
  {
    id: "atelier-moto-jacket",
    slug: "full-grain-leather-jacket",
    name: "Atelier Leather Jacket",
    subtitle: "Supple vegetable-tanned lambskin",
    category: "Jackets",
    price: 420,
    compareAtPrice: 480,
    tag: "$420",
    colorName: "Jet Black",
    colorHex: "#141416",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Clean minimalist blouson cut from drum-dyed lambskin leather with brushed silver two-way hardware and quilted cupro lining.",
    details: ["Full-grain lambskin", "Two-way zip", "Cupro lining", "Interior welt pocket"],
    fabricCare: "100% Lambskin Leather · Specialist leather care only.",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    isNewArrival: true,
    collectionId: "transitional-outerwear",
    badge: "Limited Run",
    rating: 5.0,
    reviewCount: 51,
  },
];

export const RAIL_ITEMS = PRODUCTS.filter((p) => p.onRail);

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "Tops",
    label: "Tops & Knitwear",
    description: "Heavyweight 240–400 gsm organic jerseys and lambswool knits.",
    image:
      "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    isCutout: true,
    countLabel: "7 pieces",
  },
  {
    id: "Shirts",
    label: "Shirts & Polos",
    description: "Japanese oxford weaves, honeycomb piqué, and slub henleys.",
    image:
      "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    isCutout: true,
    countLabel: "3 pieces",
  },
  {
    id: "Jeans",
    label: "Denim & Jeans",
    description: "Shuttle-loomed Okayama selvedge and ozone-washed silhouettes.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    countLabel: "2 pieces",
  },
  {
    id: "Dresses",
    label: "Dresses",
    description: "Bias-cut liquid mulberry silk and architectural column forms.",
    image:
      "https://images.unsplash.com/photo-1599672825864-9f44ebac59d1?auto=format&fit=crop&w=900&q=80",
    countLabel: "2 pieces",
  },
  {
    id: "Jackets",
    label: "Jackets & Coats",
    description: "Water-repellent Italian gabardine and vegetable-tanned leather.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    countLabel: "2 pieces",
  },
];

export const FEATURED_COLLECTIONS: Collection[] = [
  {
    id: "monolith",
    title: "The Heavyweight Edit",
    eyebrow: "Capsule 01 · Everyday Architecture",
    description:
      "Combed organic cotton tees, oxford shirting, and 400 gsm brushed fleece engineered to hold their drape season after season.",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1400&q=80",
    categoryFilter: "Tops",
    pieceCount: 8,
  },
  {
    id: "transitional-outerwear",
    title: "Transitional Outerwear",
    eyebrow: "Capsule 02 · Storm & Leather",
    description:
      "Sharp gabardine trench silhouettes and supple drum-dyed lambskin paired with fine Australian lambswool layers.",
    image:
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
    categoryFilter: "Jackets",
    pieceCount: 4,
  },
  {
    id: "atelier-denim",
    title: "Okayama Selvedge Study",
    eyebrow: "Capsule 03 · Indigo & Stone",
    description:
      "13.5 oz shuttle-loomed raw indigo and relaxed ozone-rinsed denim tailored for clean everyday proportion.",
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=80",
    categoryFilter: "Jeans",
    pieceCount: 2,
  },
  {
    id: "evening-drape",
    title: "Nocturne Silk & Crepe",
    eyebrow: "Capsule 04 · Evening Form",
    description:
      "Fluid bias-cut mulberry satin and structured wool-silk column dresses crafted for understated presence.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    categoryFilter: "Dresses",
    pieceCount: 2,
  },
];
