import type {
  ActiveStyleCategory,
  CategoryTile,
  Collection,
  CollectionId,
  Product,
  ProductCategory,
  ProductColor,
  ProductDepartment,
  ProductFit,
  ProductSilhouette,
  ProductSubCategory,
  StyleCategory,
  StyleCategoryMeta,
} from "@/data/product-types";
import {
  createStudioGarmentPreviewSvg,
  type StudioGarmentKind,
} from "@/data/garment-previews";
import { USER_PROVIDED_PRODUCTS } from "@/data/custom-catalog";

export type {
  ActiveStyleCategory,
  CategoryTile,
  Collection,
  CollectionId,
  Product,
  ProductCategory,
  ProductColor,
  ProductDepartment,
  ProductFit,
  ProductSilhouette,
  ProductSubCategory,
  StudioGarmentKind,
  StyleCategory,
  StyleCategoryMeta,
};

export const WOMEN_SUBCATEGORIES: ProductSubCategory[] = [
  "Oversized T-Shirts",
  "Baby & Graphic Tees",
  "Crop & Fitted Tops",
  "Shirts & Formal Tops",
  "Dresses & Party Wear",
  "Co-ord Sets",
  "Jeans & Baggy Pants",
  "Cargo Pants & Trousers",
  "Skirts & Shorts",
  "Kurtis & Ethnic Wear",
  "Hoodies & Sweatshirts",
  "Jackets & Winter Wear",
];

export const MEN_SUBCATEGORIES: ProductSubCategory[] = [
  "Oversized T-Shirts",
  "Baby & Graphic Tees",
  "Shirts & Formal Tops",
  "Jeans & Baggy Pants",
  "Cargo Pants & Trousers",
  "Hoodies & Sweatshirts",
  "Jackets & Winter Wear",
  "Kurtis & Ethnic Wear",
];

export const SUBCATEGORIES: ProductSubCategory[] = WOMEN_SUBCATEGORIES;

export const STYLE_CATEGORIES: StyleCategoryMeta[] = [
  {
    id: "All",
    label: "All Styles",
    description: "Complete Atelier edit curated for the hanger rail.",
    keywords: ["all", "everything", "reset", "show all", "default"],
  },
  {
    id: "Casual",
    label: "Casual",
    description: "Heavyweight organic tees, easy polos, and relaxed silhouettes.",
    keywords: ["casual", "everyday", "t-shirt", "tshirt", "tee", "daily", "relaxed"],
  },
  {
    id: "Formal",
    label: "Formal",
    description: "Crisp Japanese oxford shirting, tailored blazers, and evening suiting.",
    keywords: ["formal", "office", "business", "work", "blazer", "suit", "shirt", "trouser"],
  },
  {
    id: "Party Wear",
    label: "Party Wear",
    description: "Midnight velvet layers, draped silk evening wear, and statement cuts.",
    keywords: ["party", "party wear", "night", "club", "cocktail", "evening", "celebration"],
  },
  {
    id: "Traditional",
    label: "Traditional",
    description: "Handloom mandarin-collar kurtas, Nehru vests, and ceremonial tunics.",
    keywords: ["traditional", "ethnic", "festive", "kurta", "ceremony", "heritage", "cultural"],
  },
  {
    id: "Sportswear",
    label: "Sportswear",
    description: "Breathable performance jerseys, active pullovers, and track layers.",
    keywords: ["sport", "sportswear", "active", "activewear", "gym", "athletic", "workout", "running"],
  },
  {
    id: "Winter Wear",
    label: "Winter Wear",
    description: "400 gsm brushed hoodies, lambswool knits, and structured overcoats.",
    keywords: ["winter", "winter wear", "cold", "jacket", "coat", "hoodie", "sweater", "knit", "warm"],
  },
];

// Studio garment artwork helper imported from @/data/garment-previews

export const CATEGORIES: ProductCategory[] = [
  "Tops",
  "Shirts",
  "Jeans",
  "Dresses",
  "Jackets",
];

const BASE_PRODUCTS: Product[] = [
  {
    id: "bone-tee",
    slug: "heavyweight-tee-bone",
    name: "Heavyweight Tee · Bone",
    subtitle: "240 gsm organic combed cotton",
    category: "Tops",
    styleCategories: ["Casual", "Sportswear"],
    price: 48,
    tag: "$48",
    colorName: "Bone",
    colorHex: "#EFEBE2",
    colors: [
      { name: "Bone", hex: "#EFEBE2" },
      { name: "Obsidian", hex: "#101214" },
      { name: "Heather Ash", hex: "#A0A5AB" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "240 gsm organic cotton jersey with a structured ribbed collar and tonal DHxWHY chest embroidery.",
    details: ["240 gsm jersey", "Regular fit", "Tonal embroidery", "Pre-shrunk"],
    fabricCare: "100% Organic Cotton · Machine wash cold inside out, dry flat.",
    image:
      "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/69/69937e656430ae33d950303e0d53051273e5b02189750ef1e7429ec4bbf95e20.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/83/838468c32f16b4acba62e4601276737411156052444712ff2534fefe994a7bed.webp",
    isTransparentCutout: true,
    railKind: "tee",
    isTrending: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 1,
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
    styleCategories: ["Casual", "Party Wear"],
    price: 52,
    tag: "$52",
    colorName: "Obsidian",
    colorHex: "#101214",
    colors: [
      { name: "Obsidian", hex: "#101214" },
      { name: "Bone", hex: "#EFEBE2" },
      { name: "Warm Ochre", hex: "#DE9C31" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Deep black 240 gsm cotton tee finished with crisp water-based CCgather typography front and back.",
    details: ["240 gsm", "Regular fit", "Screen print", "Dropped rib collar"],
    fabricCare: "100% Combed Cotton · Cold gentle wash, do not iron print.",
    image:
      "https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/d7/d769f183472d0fd98a7aff2a643593748cd36ef9da1497d9bf6f0d87d1025a9b.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/fe/fec6f7e96b198cc5b9aad333ca2c4c10968a746d87f6dc11d9c118607b509058.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/b3/b3b6984ea94b8b8cd19fb15387e89dca457ac0f947115c2a54a33217e4fb4571.webp",
    isTransparentCutout: true,
    railKind: "tee",
    isNewArrival: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 3,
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
    styleCategories: ["Formal", "Casual"],
    price: 74,
    tag: "$74",
    colorName: "Pale Sky",
    colorHex: "#A3D3EB",
    colors: [
      { name: "Pale Sky", hex: "#A3D3EB" },
      { name: "Crisp Ivory", hex: "#F7F5F0" },
      { name: "Slate Navy", hex: "#2A394A" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Pale sky oxford button-down tailored with mother-of-pearl buttons, single chest pocket, and micro embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket", "Box pleat back"],
    fabricCare: "100% Cotton Oxford · Machine wash warm, steam press.",
    image:
      "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/9b/9be14e5dce879756775677e2d82dadc2ad9a1690b7df2f82de360cb3600d0ee5.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/59/5984d5ca60fd1aeee7e688ec33c2219a1c537fcde90d2accab813c13985f8632.webp",
    isTransparentCutout: true,
    railKind: "shirt",
    isTrending: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 0,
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
    styleCategories: ["Winter Wear", "Casual"],
    price: 96,
    compareAtPrice: 118,
    tag: "$96",
    colorName: "Olive Moss",
    colorHex: "#758151",
    colors: [
      { name: "Olive Moss", hex: "#758151" },
      { name: "Espresso", hex: "#43342C" },
      { name: "Charcoal", hex: "#2E3033" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Chunky olive lambswool cardigan knitted in a dense 5-gauge rib with turned walnut buttons.",
    details: ["100% Lambswool", "Wooden buttons", "Relaxed V-neck", "Ribbed cuffs"],
    fabricCare: "100% Extra-Fine Lambswool · Hand wash cold, dry flat.",
    image:
      "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/58/581b13c5ca241c653dc94d2c8048c92a60f022cfbaaf153261076d3a6655827e.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/d9/d9178d906d37268565cf10af3431aee543aacfc73610f7fa7b0fa4758c498cb3.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/de/dee1c529600e0460413f1a9b07a29bedb7ea7dc96181fce5d9d6501231e6e45d.webp",
    isTransparentCutout: true,
    railKind: "knit",
    isTrending: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 2,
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
    styleCategories: ["Winter Wear", "Sportswear", "Casual"],
    price: 88,
    tag: "$88",
    colorName: "Heather Ash",
    colorHex: "#A0A5AB",
    colors: [
      { name: "Heather Ash", hex: "#A0A5AB" },
      { name: "Jet Black", hex: "#151618" },
      { name: "Muted Lilac", hex: "#CCB2E0" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Heavyweight heather fleece hoodie with a double-lined architectural hood, kangaroo pocket, and tonal chest mark.",
    details: ["400 gsm fleece", "Double-lined hood", "Kangaroo pocket", "Chest print"],
    fabricCare: "85% Organic Cotton, 15% Recycled Poly · Wash cold.",
    image:
      "https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/51/51750ba098dd622df46695bca781b3f0ec336a36b93b070e638cc04455def6d6.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/e7/e75c4ac8fb7f14caae756338a31f81f1437bb312b78e0d7d906e9f956e7968fa.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/a2/a2eb2463d52146c341ede6bb9f6067e917a23eb29b7b1d1d4c40ac084a01c7ce.webp",
    isTransparentCutout: true,
    railKind: "hoodie",
    isNewArrival: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 5,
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
    styleCategories: ["Winter Wear", "Casual", "Sportswear"],
    price: 78,
    tag: "$78",
    colorName: "Muted Lilac",
    colorHex: "#CCB2E0",
    colors: [
      { name: "Muted Lilac", hex: "#CCB2E0" },
      { name: "Heather Ash", hex: "#A0A5AB" },
      { name: "Bone", hex: "#EFEBE2" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Soft garment-dyed lilac crewneck crafted from loopback cotton fleece with raised puff typography.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print", "Garment-dyed"],
    fabricCare: "100% Cotton · Wash separately on cold cycle.",
    image:
      "https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/8e/8e38660e2add9637c27846d9b8d620f2abb228a5a153ccfd7b1c808b6845e1f8.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/b9/b9214a6e009ce4b3044595a51ea010c299135bab5b26775c43d7175c86e77898.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/59/591872e42b483c43c1cd08a3ac4d7d40c0b5fa2bc585a36096faded2e696e84e.webp",
    isTransparentCutout: true,
    railKind: "knit",
    isNewArrival: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 5,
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
    styleCategories: ["Casual", "Formal", "Sportswear"],
    price: 62,
    tag: "$62",
    colorName: "Forest Pine",
    colorHex: "#185B37",
    colors: [
      { name: "Forest Pine", hex: "#185B37" },
      { name: "Midnight Navy", hex: "#1D2B3D" },
      { name: "Bone", hex: "#EFEBE2" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Tailored forest green piqué polo featuring a flat-knit collar, two-button placket, and bone chest embroidery.",
    details: ["Piqué knit", "Two-button placket", "Embroidered", "Side hem vents"],
    fabricCare: "100% Combed Cotton · Machine wash cold, hang dry.",
    image:
      "https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1b6e33cc54c6e35637374736a16894.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/19/19fe43cb681195ae227e3164088d86a07a1b6e33cc54c6e35637374736a16894.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/e0/e095182b1a7f04e600c5662aa871b4c055c294b152586817d84e312c22f744cf.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/00/005a8e10be234bc40917f3153208b8196ba1610c53c987e39942da1f4a7cd808.webp",
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 2,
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
    styleCategories: ["Winter Wear", "Casual"],
    price: 56,
    tag: "$56",
    colorName: "Dusty Brick",
    colorHex: "#B05139",
    colors: [
      { name: "Dusty Brick", hex: "#B05139" },
      { name: "Charcoal", hex: "#2E3033" },
      { name: "Warm Sand", hex: "#D6CBB8" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Worn-in dusty brick henley cut from textured slub cotton with a three-button corozo placket.",
    details: ["Slub cotton", "Three buttons", "Long sleeve", "Enzyme washed"],
    fabricCare: "100% Organic Slub Cotton · Machine wash cold.",
    image:
      "https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/84/84aa4b0e21ed11fcbc083647a607b94ee3a6c21cb66c114cfb1dad0792c15499.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/01/01c299df56a29afca8dad4a64858bd506667338bfbd0435118e6c3698c7881b3.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/9c/9ca38eeb156aae7d199d3c1ffb7947e395f77d1f094eea006c1b5fbb22352b4e.webp",
    isTransparentCutout: true,
    railKind: "knit",
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 4,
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
    styleCategories: ["Casual", "Winter Wear"],
    price: 58,
    tag: "$58",
    colorName: "Ink & Bone",
    colorHex: "#E4DFD3",
    colors: [
      { name: "Ink & Bone", hex: "#E4DFD3" },
      { name: "Navy & Ecru", hex: "#202A3A" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Architectural boat-neck Breton marinière knitted from crisp 220 gsm combed yarn in ink and warm bone.",
    details: ["220 gsm", "Boat neck", "Long sleeve", "Yarn-dyed stripe"],
    fabricCare: "100% Cotton · Machine wash cold, reshape while damp.",
    image:
      "https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/09/096002a95aba7de9c197de4cb5c78cbbe17c1677b19c547cc20c6dbef47a899c.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/74/74408a7dbb4f4fc6761ebb8d6ed93187248cddf75e1c2e70d38d04dfdd328776.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/ed/eda3afca537071a80d7d82b3f0d1055b56f1f3263c20772224bae6660bf4072c.webp",
    isTransparentCutout: true,
    railKind: "knit",
    isTrending: true,
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 0,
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
    styleCategories: ["Casual", "Sportswear"],
    price: 52,
    tag: "$52",
    colorName: "Warm Ochre",
    colorHex: "#DE9C31",
    colors: [
      { name: "Warm Ochre", hex: "#DE9C31" },
      { name: "Bone", hex: "#EFEBE2" },
      { name: "Obsidian", hex: "#101214" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Sun-washed ochre boxy tee with dropped shoulders, subtle chest stamp, and oversized back typography.",
    details: ["Oversized", "Dropped shoulder", "Back print", "260 gsm"],
    fabricCare: "100% Organic Cotton · Cold wash inside out.",
    image:
      "https://cdn.21st.dev/assets/mirror/72/7208c811f54e123dd7b1a5c1c3926f43ca832f6c4c20c45de10671ffd544409d.webp",
    railImage:
      "https://cdn.21st.dev/assets/mirror/72/7208c811f54e123dd7b1a5c1c3926f43ca832f6c4c20c45de10671ffd544409d.webp",
    backImage:
      "https://cdn.21st.dev/assets/mirror/d3/d356989b7bc741c5cfc934cac34983dfb24d5d6a6b6e7b8b7f6b27cd3eceae69.webp",
    sideImage:
      "https://cdn.21st.dev/assets/mirror/bf/bf94beeafb21f9cb21aa45057a67dc8a2e23ba95c7ac0f79dd27ba3ce4a1230c.webp",
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    featuredOnDefaultRail: true,
    recommendedRunwayLook: 3,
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
    styleCategories: ["Casual"],
    price: 148,
    tag: "$148",
    colorName: "Raw Indigo",
    colorHex: "#24344D",
    colors: [
      { name: "Raw Indigo", hex: "#24344D" },
      { name: "Washed Slate", hex: "#5B7490" },
    ],
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Cut from shuttle-loomed 13.5 oz Okayama selvedge denim with a mid-high rise, clean straight leg, and custom copper rivets.",
    details: ["13.5 oz selvedge", "Straight leg", "Button fly", "Chain-stitched hem"],
    fabricCare: "100% Cotton Selvedge · Spot clean or cold soak sparingly.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    isTrending: true,
    isNewArrival: true,
    recommendedRunwayLook: 0,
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
    styleCategories: ["Casual"],
    price: 132,
    compareAtPrice: 155,
    tag: "$132",
    colorName: "Washed Slate",
    colorHex: "#5B7490",
    colors: [
      { name: "Washed Slate", hex: "#5B7490" },
      { name: "Raw Indigo", hex: "#24344D" },
    ],
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Easy wide-straight silhouette rinsed in low-impact ozone wash for lived-in softness from the first wear.",
    details: ["12 oz organic denim", "Relaxed leg", "Five-pocket", "Ozone washed"],
    fabricCare: "100% Organic Cotton · Machine wash cold, line dry.",
    image:
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80",
    recommendedRunwayLook: 1,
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
    styleCategories: ["Party Wear", "Formal"],
    price: 265,
    tag: "$265",
    colorName: "Champagne Silver",
    colorHex: "#C9C5BE",
    colors: [
      { name: "Champagne Silver", hex: "#C9C5BE" },
      { name: "Noir", hex: "#19191B" },
      { name: "Deep Burgundy", hex: "#5C1E26" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Fluid bias-cut silhouette that skims the form with a sculpted cowl neckline and luminous floor-grazing drape.",
    details: ["100% Mulberry silk", "Bias cut", "French seams", "Concealed side zip"],
    fabricCare: "100% Silk Satin · Specialist dry clean only.",
    image:
      "https://images.unsplash.com/photo-1599672825864-9f44ebac59d1?auto=format&fit=crop&w=900&q=80",
    isTrending: true,
    isNewArrival: true,
    onRail: true,
    railKind: "coat",
    silhouette: "dress",
    fit: "relaxed",
    recommendedRunwayLook: 3,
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
    styleCategories: ["Formal", "Party Wear"],
    price: 220,
    tag: "$220",
    colorName: "Noir",
    colorHex: "#19191B",
    colors: [
      { name: "Noir", hex: "#19191B" },
      { name: "Champagne Silver", hex: "#C9C5BE" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Minimalist column silhouette tailored from fine Italian wool-silk crepe with clean darting and subtle movement.",
    details: ["Wool-silk crepe", "Midi length", "Full cupro lining", "Tailored waist"],
    fabricCare: "72% Virgin Wool, 28% Silk · Dry clean only.",
    image:
      "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&w=900&q=80",
    onRail: true,
    railKind: "coat",
    silhouette: "dress",
    fit: "tailored",
    recommendedRunwayLook: 4,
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
    styleCategories: ["Winter Wear", "Formal"],
    price: 295,
    tag: "$295",
    colorName: "Warm Camel",
    colorHex: "#B5946B",
    colors: [
      { name: "Warm Camel", hex: "#B5946B" },
      { name: "Espresso", hex: "#3A2C22" },
      { name: "Jet Black", hex: "#141416" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Signature storm-flapped trench cut in tightly woven Italian cotton gabardine with horn buttons and adjustable cuff tabs.",
    details: ["Water-repellent twill", "Horn buttons", "Raglan sleeve", "Detachable belt"],
    fabricCare: "100% Combed Cotton Gabardine · Dry clean recommended.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    isTrending: true,
    isNewArrival: true,
    onRail: true,
    railKind: "coat",
    recommendedRunwayLook: 4,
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
    styleCategories: ["Winter Wear", "Party Wear"],
    price: 420,
    compareAtPrice: 480,
    tag: "$420",
    colorName: "Jet Black",
    colorHex: "#141416",
    colors: [
      { name: "Jet Black", hex: "#141416" },
      { name: "Oxblood", hex: "#4D1E24" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Clean minimalist blouson cut from drum-dyed lambskin leather with brushed silver two-way hardware and quilted cupro lining.",
    details: ["Full-grain lambskin", "Two-way zip", "Cupro lining", "Interior welt pocket"],
    fabricCare: "100% Lambskin Leather · Specialist leather care only.",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    isNewArrival: true,
    onRail: true,
    railKind: "jacket",
    recommendedRunwayLook: 3,
    collectionId: "transitional-outerwear",
    badge: "Limited Run",
    rating: 5.0,
    reviewCount: 51,
  },
  // Curated smart-rail garments across Formal, Party Wear, Traditional, Sportswear & Winter Wear
  {
    id: "formal-poplin-ivory",
    slug: "tailored-poplin-shirt-ivory",
    name: "Tailored Poplin Shirt · Ivory",
    subtitle: "120/2 double-ply Egyptian cotton",
    category: "Shirts",
    styleCategories: ["Formal"],
    price: 118,
    tag: "$118",
    colorName: "Crisp Ivory",
    colorHex: "#F4F1EA",
    colors: [
      { name: "Crisp Ivory", hex: "#F4F1EA" },
      { name: "Pale Sky", hex: "#A3D3EB" },
      { name: "Slate Charcoal", hex: "#2F343A" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Architectural spread-collar formal shirt woven from crisp two-fold poplin with concealed mother-of-pearl placket.",
    details: ["120/2 Poplin", "Spread collar", "Mother-of-pearl", "Darted back"],
    fabricCare: "100% Egyptian Cotton · Gentle wash or press finish.",
    image: createStudioGarmentPreviewSvg("shirt", "#F4F1EA", "#CFC9BC"),
    isTransparentCutout: true,
    railKind: "shirt",
    onRail: true,
    recommendedRunwayLook: 0,
    collectionId: "monolith",
    badge: "Formal Edit",
    rating: 4.9,
    reviewCount: 64,
  },
  {
    id: "formal-wool-blazer",
    slug: "structured-wool-blazer-graphite",
    name: "Structured Wool Blazer · Graphite",
    subtitle: "Super 120s Italian worsted wool",
    category: "Jackets",
    styleCategories: ["Formal", "Party Wear"],
    price: 340,
    tag: "$340",
    colorName: "Graphite",
    colorHex: "#2D3035",
    colors: [
      { name: "Graphite", hex: "#2D3035" },
      { name: "Midnight Navy", hex: "#1B2638" },
      { name: "Warm Camel", hex: "#B5946B" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Unstructured single-breasted formal blazer with clean notch lapels, horn buttons, and full breathable cupro lining.",
    details: ["Super 120s wool", "Notch lapel", "Horn buttons", "Cupro lining"],
    fabricCare: "100% Virgin Wool · Dry clean only.",
    image: createStudioGarmentPreviewSvg("jacket", "#2D3035", "#181A1D"),
    isTransparentCutout: true,
    railKind: "jacket",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "transitional-outerwear",
    badge: "Tailored",
    rating: 5.0,
    reviewCount: 49,
  },
  {
    id: "formal-merino-overcoat",
    slug: "double-faced-formal-coat",
    name: "Double-Faced Formal Overcoat",
    subtitle: "Cashmere-wool executive coat",
    category: "Jackets",
    styleCategories: ["Formal", "Winter Wear"],
    price: 385,
    tag: "$385",
    colorName: "Midnight Navy",
    colorHex: "#1D2636",
    colors: [
      { name: "Midnight Navy", hex: "#1D2636" },
      { name: "Charcoal", hex: "#2C2E33" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Knee-length formal overcoat hand-finished in double-faced wool-cashmere that layers smoothly over suiting.",
    details: ["90% Wool, 10% Cashmere", "Horn closure", "Peak lapel", "Back vent"],
    fabricCare: "Wool Cashmere Blend · Specialist dry clean.",
    image: createStudioGarmentPreviewSvg("coat", "#1D2636", "#101622"),
    isTransparentCutout: true,
    railKind: "coat",
    onRail: true,
    recommendedRunwayLook: 0,
    collectionId: "transitional-outerwear",
    rating: 4.9,
    reviewCount: 37,
  },
  {
    id: "party-velvet-jacket",
    slug: "nocturne-velvet-dinner-jacket",
    name: "Nocturne Velvet Dinner Jacket",
    subtitle: "Silk-pile evening tailoring",
    category: "Jackets",
    styleCategories: ["Party Wear", "Formal"],
    price: 310,
    tag: "$310",
    colorName: "Burgundy Noir",
    colorHex: "#4E1D27",
    colors: [
      { name: "Burgundy Noir", hex: "#4E1D27" },
      { name: "Obsidian", hex: "#141416" },
      { name: "Emerald", hex: "#143D2B" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Lustrous cotton-silk velvet evening jacket designed with sleek tonal satin trim for late-night receptions.",
    details: ["Silk-pile velvet", "Satin piping", "Slim tailored fit", "Interior pocket"],
    fabricCare: "Cotton-Silk Velvet · Specialist dry clean.",
    image: createStudioGarmentPreviewSvg("jacket", "#4E1D27", "#230D12"),
    isTransparentCutout: true,
    railKind: "jacket",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "evening-drape",
    badge: "Party Edit",
    rating: 4.9,
    reviewCount: 45,
  },
  {
    id: "party-satin-shirt",
    slug: "liquid-satin-evening-shirt",
    name: "Liquid Satin Party Shirt",
    subtitle: "Fluid silk-viscose twill",
    category: "Shirts",
    styleCategories: ["Party Wear"],
    price: 145,
    tag: "$145",
    colorName: "Moonlight Pearl",
    colorHex: "#D8D3CA",
    colors: [
      { name: "Moonlight Pearl", hex: "#D8D3CA" },
      { name: "Midnight Onyx", hex: "#191A1D" },
      { name: "Plum Dusk", hex: "#4D3147" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Luminous relaxed-drape party shirt featuring covered tonal buttons and French cuffs that catch ambient light.",
    details: ["Silk-viscose blend", "Covered placket", "Relaxed drape", "French cuff"],
    fabricCare: "65% Viscose, 35% Mulberry Silk · Dry clean or hand wash cold.",
    image: createStudioGarmentPreviewSvg("shirt", "#D8D3CA", "#B7B0A4"),
    isTransparentCutout: true,
    railKind: "shirt",
    onRail: true,
    recommendedRunwayLook: 3,
    collectionId: "evening-drape",
    badge: "Night Out",
    rating: 4.8,
    reviewCount: 52,
  },
  {
    id: "party-reign-hoodie",
    slug: "street-luxe-graphic-hoodie",
    name: "Starlight Graphic Hoodie",
    subtitle: "Heavyweight statement fleece",
    category: "Tops",
    styleCategories: ["Party Wear", "Winter Wear", "Casual"],
    price: 199,
    tag: "$199",
    colorName: "Noir Silver",
    colorHex: "#1B1B1E",
    colors: [
      { name: "Noir Silver", hex: "#1B1B1E" },
      { name: "Ash Grey", hex: "#9FA4AA" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Elevated streetwear party hoodie with metallic-tone chest motif and boxy cropped silhouette straight from the Runway collection.",
    details: ["Heavyweight fleece", "Metallic graphic", "Boxy fit", "Drop shoulder"],
    fabricCare: "100% Cotton Fleece · Cold gentle wash.",
    image: "https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp",
    railImage: "https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp",
    isTransparentCutout: true,
    railKind: "hoodie",
    onRail: true,
    recommendedRunwayLook: 3,
    collectionId: "monolith",
    badge: "Runway Piece",
    rating: 4.9,
    reviewCount: 78,
  },
  {
    id: "trad-silk-kurta",
    slug: "handloom-silk-kurta-ivory",
    name: "Handloom Silk Kurta · Ivory",
    subtitle: "Mandarin-collar heritage weave",
    category: "Shirts",
    styleCategories: ["Traditional", "Party Wear"],
    price: 168,
    tag: "$168",
    colorName: "Warm Ivory",
    colorHex: "#EFE6D5",
    colors: [
      { name: "Warm Ivory", hex: "#EFE6D5" },
      { name: "Royal Saffron", hex: "#C88A32" },
      { name: "Deep Maroon", hex: "#5F1E28" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Handwoven raw silk-cotton traditional kurta with tonal resham placket stitching, side vents, and structured band collar.",
    details: ["Raw silk-cotton", "Mandarin collar", "Resham stitch", "Side pockets"],
    fabricCare: "70% Handloom Cotton, 30% Tussar Silk · Dry clean recommended.",
    image: createStudioGarmentPreviewSvg("coat", "#EFE6D5", "#C7B28E"),
    isTransparentCutout: true,
    railKind: "coat",
    onRail: true,
    recommendedRunwayLook: 2,
    collectionId: "evening-drape",
    badge: "Heritage",
    rating: 5.0,
    reviewCount: 83,
  },
  {
    id: "trad-nehru-jacket",
    slug: "jacquard-nehru-festive-jacket",
    name: "Jacquard Festive Jacket",
    subtitle: "Woven brocade bandhgala cut",
    category: "Jackets",
    styleCategories: ["Traditional", "Formal"],
    price: 215,
    tag: "$215",
    colorName: "Emerald & Gold",
    colorHex: "#1E4D3B",
    colors: [
      { name: "Emerald & Gold", hex: "#1E4D3B" },
      { name: "Crimson Wine", hex: "#641F29" },
      { name: "Obsidian Gold", hex: "#1D1D20" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Ceremonial textured jacquard jacket featuring an upright bandhgala collar, antique brass-tone buttons, and breathable silk lining.",
    details: ["Woven jacquard", "Bandhgala collar", "Brass buttons", "Silk lining"],
    fabricCare: "Textured Silk Blend · Specialist dry clean.",
    image: createStudioGarmentPreviewSvg("jacket", "#1E4D3B", "#B89347"),
    isTransparentCutout: true,
    railKind: "jacket",
    onRail: true,
    recommendedRunwayLook: 2,
    collectionId: "transitional-outerwear",
    badge: "Festive",
    rating: 4.9,
    reviewCount: 57,
  },
  {
    id: "trad-saffron-tunic",
    slug: "saffron-cotton-festive-kurta",
    name: "Saffron Festive Kurta",
    subtitle: "Chanderi hand-spun cotton",
    category: "Shirts",
    styleCategories: ["Traditional"],
    price: 138,
    tag: "$138",
    colorName: "Gilded Ochre",
    colorHex: "#D18D38",
    colors: [
      { name: "Gilded Ochre", hex: "#D18D38" },
      { name: "Ivory Cream", hex: "#EFE6D5" },
      { name: "Sage Green", hex: "#6F8367" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Lightweight Chanderi cotton festive kurta finished with antique gold piping along the collar and buttoned placket.",
    details: ["Chanderi cotton", "Gold piping", "Comfort cut", "Breathable weave"],
    fabricCare: "100% Hand-spun Cotton · Cold gentle hand wash.",
    image: createStudioGarmentPreviewSvg("shirt", "#D18D38", "#8F591B"),
    isTransparentCutout: true,
    railKind: "shirt",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "monolith",
    rating: 4.8,
    reviewCount: 41,
  },
  {
    id: "sport-aero-tee",
    slug: "aero-mesh-training-tee",
    name: "Aero Mesh Training Tee",
    subtitle: "Moisture-wicking micro-knit",
    category: "Tops",
    styleCategories: ["Sportswear", "Casual"],
    price: 54,
    tag: "$54",
    colorName: "Cobalt Pulse",
    colorHex: "#244C7E",
    colors: [
      { name: "Cobalt Pulse", hex: "#244C7E" },
      { name: "Volt Ash", hex: "#D5DDD0" },
      { name: "Graphite", hex: "#1F2226" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Engineered four-way stretch activewear T-shirt with articulated raglan seams and laser-perforated ventilation.",
    details: ["Moisture-wicking", "4-way stretch", "Raglan shoulder", "Quick dry"],
    fabricCare: "88% Recycled Poly, 12% Elastane · Cold wash, air dry.",
    image: createStudioGarmentPreviewSvg("tee", "#244C7E", "#132B49"),
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    recommendedRunwayLook: 1,
    collectionId: "monolith",
    badge: "Active",
    rating: 4.8,
    reviewCount: 92,
  },
  {
    id: "sport-track-jacket",
    slug: "velocity-track-shell-jacket",
    name: "Velocity Track Shell",
    subtitle: "Ultralight ripstop active layer",
    category: "Jackets",
    styleCategories: ["Sportswear", "Winter Wear"],
    price: 128,
    tag: "$128",
    colorName: "Storm Slate",
    colorHex: "#323B46",
    colors: [
      { name: "Storm Slate", hex: "#323B46" },
      { name: "Stealth Black", hex: "#16171A" },
      { name: "Alpine White", hex: "#EAEDF0" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Wind-resistant performance track jacket with reflective piping, articulated elbows, and zippered phone pocket.",
    details: ["Windproof ripstop", "Reflective trim", "Zip pockets", "Mesh back vent"],
    fabricCare: "100% Technical Nylon · Machine wash cold.",
    image: createStudioGarmentPreviewSvg("jacket", "#323B46", "#9AA6B5"),
    isTransparentCutout: true,
    railKind: "jacket",
    onRail: true,
    recommendedRunwayLook: 5,
    collectionId: "transitional-outerwear",
    badge: "Sport",
    rating: 4.9,
    reviewCount: 73,
  },
  {
    id: "sport-varsity-hoodie",
    slug: "athletic-varsity-hoodie",
    name: "Athletic Varsity Hoodie",
    subtitle: "Runway cotton-poly active fleece",
    category: "Tops",
    styleCategories: ["Sportswear", "Winter Wear", "Casual"],
    price: 199,
    tag: "$199",
    colorName: "Racing Green",
    colorHex: "#1E4433",
    colors: [
      { name: "Racing Green", hex: "#1E4433" },
      { name: "Heather Ash", hex: "#A0A5AB" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Heavyweight athletic warm-up hoodie with collegiate chest lettering and rib gussets from the Runway capsule.",
    details: ["Heavy fleece", "Side rib gusset", "Varsity crest", "Relaxed fit"],
    fabricCare: "80% Cotton, 20% Poly · Cold machine wash.",
    image: "https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp",
    railImage: "https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp",
    isTransparentCutout: true,
    railKind: "hoodie",
    onRail: true,
    recommendedRunwayLook: 2,
    collectionId: "monolith",
    badge: "Runway Piece",
    rating: 4.8,
    reviewCount: 64,
  },
  // Curated Zara / H&M / ASOS / Myntra-inspired expansions across key silhouettes
  {
    id: "oversized-boxy-charcoal",
    slug: "boxy-oversized-tee-charcoal",
    name: "Boxy Oversized Tee · Charcoal",
    subtitle: "270 gsm pigment-dyed cotton",
    category: "Tops",
    styleCategories: ["Casual", "Sportswear"],
    silhouette: "oversized-tee",
    fit: "oversized",
    price: 54,
    tag: "$54",
    colorName: "Washed Charcoal",
    colorHex: "#2F3136",
    colors: [
      { name: "Washed Charcoal", hex: "#2F3136" },
      { name: "Warm Ochre", hex: "#DE9C31" },
      { name: "Bone", hex: "#EFEBE2" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Wide drop-shoulder boxy silhouette enzyme-washed for a soft matte drape and thick twin-needle collar.",
    details: ["270 gsm cotton", "Oversized fit", "Pigment dyed", "Dropped shoulder"],
    fabricCare: "100% Organic Cotton · Machine wash cold, line dry.",
    image: createStudioGarmentPreviewSvg("tee", "#2F3136", "#1C1D20"),
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    recommendedRunwayLook: 3,
    collectionId: "monolith",
    badge: "Oversized",
    rating: 4.9,
    reviewCount: 77,
  },
  {
    id: "oversized-acid-sage",
    slug: "relaxed-oversized-tee-sage",
    name: "Oversized Acid Tee · Sage",
    subtitle: "Heavy loopback drop-shoulder tee",
    category: "Tops",
    styleCategories: ["Casual"],
    silhouette: "oversized-tee",
    fit: "oversized",
    price: 50,
    tag: "$50",
    colorName: "Mineral Sage",
    colorHex: "#879681",
    colors: [
      { name: "Mineral Sage", hex: "#879681" },
      { name: "Sandstone", hex: "#D9CFC0" },
      { name: "Obsidian", hex: "#141416" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Relaxed boxy fit cut wide through the chest with half-length elbow sleeves and clean tonal back seam.",
    details: ["255 gsm jersey", "Boxy drape", "Elbow sleeve", "Pre-shrunk"],
    fabricCare: "100% Combed Cotton · Cold gentle wash.",
    image: createStudioGarmentPreviewSvg("tee", "#879681", "#5E6B59"),
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    recommendedRunwayLook: 2,
    collectionId: "monolith",
    rating: 4.8,
    reviewCount: 59,
  },
  {
    id: "oversized-espresso",
    slug: "atelier-oversized-tee-espresso",
    name: "Studio Oversized Tee · Espresso",
    subtitle: "300 gsm heavyweight interlock",
    category: "Tops",
    styleCategories: ["Casual", "Winter Wear"],
    silhouette: "oversized-tee",
    fit: "oversized",
    price: 56,
    tag: "$56",
    colorName: "Espresso",
    colorHex: "#3C2E26",
    colors: [
      { name: "Espresso", hex: "#3C2E26" },
      { name: "Bone", hex: "#EFEBE2" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Substantial interlock jersey tee inspired by architectural streetwear proportions with a crisp high crew neck.",
    details: ["300 gsm interlock", "Oversized silhouette", "High rib neck", "Split hem"],
    fabricCare: "100% Cotton Interlock · Cold wash inside out.",
    image: createStudioGarmentPreviewSvg("tee", "#3C2E26", "#231A15"),
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "monolith",
    badge: "Studio Fit",
    rating: 4.9,
    reviewCount: 68,
  },
  {
    id: "casual-reign-tee",
    slug: "runway-jersey-tee-reign",
    name: "Runway Graphic Tee · Noir",
    subtitle: "Contrast collar brushed jersey",
    category: "Tops",
    styleCategories: ["Casual", "Party Wear"],
    silhouette: "tee",
    fit: "regular",
    price: 64,
    tag: "$64",
    colorName: "Obsidian / Rose",
    colorHex: "#151517",
    colors: [
      { name: "Obsidian / Rose", hex: "#151517" },
      { name: "Obsidian", hex: "#101214" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Runway-featured jersey tee pairing a contrast blush crew neck with gothic chest typography.",
    details: ["Combed jersey", "Contrast rib neck", "Graphic print", "Straight hem"],
    fabricCare: "100% Cotton · Wash cold inside out.",
    image: "https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp",
    railImage: "https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp",
    isTransparentCutout: true,
    railKind: "tee",
    onRail: true,
    recommendedRunwayLook: 3,
    collectionId: "monolith",
    badge: "Runway Pick",
    rating: 4.8,
    reviewCount: 81,
  },
  {
    id: "formal-twill-slate",
    slug: "tailored-twill-shirt-slate",
    name: "Tailored Twill Shirt · Pearl Slate",
    subtitle: "Crisp non-iron diagonal twill",
    category: "Shirts",
    styleCategories: ["Formal"],
    silhouette: "formal-shirt",
    fit: "tailored",
    price: 112,
    tag: "$112",
    colorName: "Pearl Slate",
    colorHex: "#C9D3DC",
    colors: [
      { name: "Pearl Slate", hex: "#C9D3DC" },
      { name: "Crisp Ivory", hex: "#F4F1EA" },
      { name: "Pale Sky", hex: "#A3D3EB" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Refined herringbone-twill formal shirt cut cleanly through the waist with removable collar stays and rounded barrel cuffs.",
    details: ["Diagonal twill", "Tailored fit", "Collar stays", "Barrel cuff"],
    fabricCare: "100% Long-Staple Cotton · Warm iron.",
    image: createStudioGarmentPreviewSvg("shirt", "#C9D3DC", "#9BA7B4"),
    isTransparentCutout: true,
    railKind: "shirt",
    onRail: true,
    recommendedRunwayLook: 0,
    collectionId: "monolith",
    badge: "Tailored",
    rating: 4.9,
    reviewCount: 54,
  },
  {
    id: "formal-striped-poplin",
    slug: "architect-striped-formal-shirt",
    name: "Architectural Formal Shirt · Chalk",
    subtitle: "Micro-stripe Italian poplin",
    category: "Shirts",
    styleCategories: ["Formal"],
    silhouette: "formal-shirt",
    fit: "tailored",
    price: 124,
    tag: "$124",
    colorName: "Chalk & Ink",
    colorHex: "#ECEBE6",
    colors: [
      { name: "Chalk & Ink", hex: "#ECEBE6" },
      { name: "Pale Sky", hex: "#A3D3EB" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Single-needle tailored dress shirt with concealed front placket and structured cutaway collar designed for suiting.",
    details: ["Italian poplin", "Concealed placket", "Cutaway collar", "Single-needle stitch"],
    fabricCare: "100% Cotton Poplin · Dry clean or gentle wash.",
    image: createStudioGarmentPreviewSvg("shirt", "#ECEBE6", "#6D737C"),
    isTransparentCutout: true,
    railKind: "shirt",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "monolith",
    rating: 4.9,
    reviewCount: 46,
  },
  {
    id: "dress-satin-burgundy",
    slug: "bias-satin-cocktail-dress",
    name: "Bias Satin Dress · Burgundy",
    subtitle: "Liquid evening charmeuse",
    category: "Dresses",
    styleCategories: ["Party Wear"],
    silhouette: "dress",
    fit: "relaxed",
    price: 245,
    tag: "$245",
    colorName: "Deep Burgundy",
    colorHex: "#5C1E26",
    colors: [
      { name: "Deep Burgundy", hex: "#5C1E26" },
      { name: "Champagne Silver", hex: "#C9C5BE" },
      { name: "Noir", hex: "#19191B" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Draped bias-cut evening dress in luminous satin charmeuse with delicate back tie and fluid ankle-skimming hem.",
    details: ["Bias cut satin", "Back tie detail", "Lined bodice", "Cocktail length"],
    fabricCare: "100% Silk Charmeuse · Dry clean only.",
    image: createStudioGarmentPreviewSvg("dress", "#5C1E26", "#310E13"),
    isTransparentCutout: true,
    railKind: "coat",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "evening-drape",
    badge: "Evening",
    rating: 4.9,
    reviewCount: 38,
  },
  {
    id: "dress-pleated-onyx",
    slug: "pleated-column-dress-onyx",
    name: "Pleated Atelier Dress · Onyx",
    subtitle: "Fine accordion-pleated georgette",
    category: "Dresses",
    styleCategories: ["Formal", "Party Wear"],
    silhouette: "dress",
    fit: "tailored",
    price: 235,
    tag: "$235",
    colorName: "Onyx Black",
    colorHex: "#1C1C1F",
    colors: [
      { name: "Onyx Black", hex: "#1C1C1F" },
      { name: "Warm Ivory", hex: "#EAE4D8" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Knife-pleated column dress with clean crew neckline and belted waist silhouette for gallery openings and formal dinners.",
    details: ["Knife pleats", "Detachable waist tie", "Midi hem", "Concealed zip"],
    fabricCare: "Crepe Georgette · Dry clean recommended.",
    image: createStudioGarmentPreviewSvg("dress", "#1C1C1F", "#4A4A52"),
    isTransparentCutout: true,
    railKind: "coat",
    onRail: true,
    recommendedRunwayLook: 3,
    collectionId: "evening-drape",
    badge: "Collector",
    rating: 4.8,
    reviewCount: 31,
  },
  {
    id: "jacket-cropped-wool",
    slug: "cropped-wool-blouson-espresso",
    name: "Cropped Wool Blouson · Espresso",
    subtitle: "Double-woven Melton wool",
    category: "Jackets",
    styleCategories: ["Winter Wear", "Casual"],
    silhouette: "jacket",
    fit: "regular",
    price: 285,
    tag: "$285",
    colorName: "Espresso",
    colorHex: "#44332A",
    colors: [
      { name: "Espresso", hex: "#44332A" },
      { name: "Charcoal", hex: "#282A2E" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Boxy cropped wool blouson with welt side pockets, horn zip pull, and quilted insulated interior.",
    details: ["Melton wool", "Cropped proportion", "Quilted lining", "Two-way zip"],
    fabricCare: "80% Virgin Wool, 20% Polyamide · Dry clean only.",
    image: createStudioGarmentPreviewSvg("jacket", "#44332A", "#241A14"),
    isTransparentCutout: true,
    railKind: "jacket",
    onRail: true,
    recommendedRunwayLook: 4,
    collectionId: "transitional-outerwear",
    badge: "Winter Edit",
    rating: 4.9,
    reviewCount: 44,
  },
  {
    id: "jacket-canvas-utility",
    slug: "utility-canvas-field-jacket",
    name: "Canvas Field Jacket · Olive",
    subtitle: "Waxed organic cotton twill",
    category: "Jackets",
    styleCategories: ["Casual", "Winter Wear"],
    silhouette: "jacket",
    fit: "relaxed",
    price: 210,
    tag: "$210",
    colorName: "Field Olive",
    colorHex: "#555E43",
    colors: [
      { name: "Field Olive", hex: "#555E43" },
      { name: "Sand Khaki", hex: "#B8A58B" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Structured everyday field jacket with twin gusset chest pockets, corduroy collar facing, and storm placket.",
    details: ["Heavy cotton twill", "Corduroy collar", "Gusset pockets", "Relaxed cut"],
    fabricCare: "100% Organic Cotton · Spot clean or cold gentle wash.",
    image: createStudioGarmentPreviewSvg("jacket", "#555E43", "#343A28"),
    isTransparentCutout: true,
    railKind: "jacket",
    onRail: true,
    recommendedRunwayLook: 2,
    collectionId: "transitional-outerwear",
    rating: 4.8,
    reviewCount: 53,
  },
  {
    id: "trad-chanderi-midnight",
    slug: "chanderi-festive-kurta-midnight",
    name: "Chanderi Festive Kurta · Midnight",
    subtitle: "Lustrous silk-cotton celebratory weave",
    category: "Shirts",
    styleCategories: ["Traditional", "Party Wear"],
    silhouette: "kurta",
    fit: "regular",
    price: 158,
    tag: "$158",
    colorName: "Midnight Indigo",
    colorHex: "#1E2A44",
    colors: [
      { name: "Midnight Indigo", hex: "#1E2A44" },
      { name: "Warm Ivory", hex: "#EFE6D5" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Evening celebratory kurta crafted in subtle zari-bordered Chanderi silk-cotton with metallic threadwork placket.",
    details: ["Silk-cotton Chanderi", "Zari piping", "Mandarin collar", "Side vents"],
    fabricCare: "Silk Cotton Blend · Dry clean recommended.",
    image: createStudioGarmentPreviewSvg("coat", "#1E2A44", "#C7A664"),
    isTransparentCutout: true,
    railKind: "coat",
    onRail: true,
    recommendedRunwayLook: 0,
    collectionId: "evening-drape",
    badge: "Festive",
    rating: 4.9,
    reviewCount: 36,
  },
  {
    id: "sport-quarter-zip",
    slug: "dry-tech-quarter-zip-graphite",
    name: "Dry-Tech Knit Pullover · Graphite",
    subtitle: "Thermal stretch active knit",
    category: "Tops",
    styleCategories: ["Sportswear", "Winter Wear"],
    silhouette: "active",
    fit: "regular",
    price: 92,
    tag: "$92",
    colorName: "Graphite",
    colorHex: "#30343B",
    colors: [
      { name: "Graphite", hex: "#30343B" },
      { name: "Cobalt Pulse", hex: "#244C7E" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Breathable articulated active pullover engineered for warm-ups and transitional outdoor runs with thumbhole cuffs.",
    details: ["Thermal stretch", "Thumbhole cuffs", "Flatlock seams", "Quick dry"],
    fabricCare: "90% Recycled Nylon, 10% Elastane · Cold wash.",
    image: createStudioGarmentPreviewSvg("knit", "#30343B", "#6D7684"),
    isTransparentCutout: true,
    railKind: "knit",
    onRail: true,
    recommendedRunwayLook: 5,
    collectionId: "monolith",
    badge: "Active",
    rating: 4.8,
    reviewCount: 49,
  },
];

function inferDepartment(product: Product): ProductDepartment {
  if (product.department) return product.department;
  if (product.category === "Dresses") return "Women";
  if (
    product.id.includes("satin") ||
    product.id.includes("dress") ||
    product.id.includes("lilac")
  ) {
    return "Women";
  }
  if (
    product.id.includes("formal-") ||
    product.id.includes("trad-nehru") ||
    product.id.includes("jacket-cropped")
  ) {
    return "Men";
  }
  return "Unisex";
}

function inferSubCategory(product: Product): ProductSubCategory {
  if (product.subCategory) return product.subCategory;
  const n = product.name.toLowerCase();
  if (product.category === "Dresses") return "Dresses & Party Wear";
  if (product.category === "Jeans") return "Jeans & Baggy Pants";
  if (n.includes("cargo")) return "Cargo Pants & Trousers";
  if (n.includes("skirt") || n.includes("short")) return "Skirts & Shorts";
  if (n.includes("co-ord") || n.includes("coord")) return "Co-ord Sets";
  if (n.includes("kurta") || n.includes("kurti") || n.includes("festive")) {
    return "Kurtis & Ethnic Wear";
  }
  if (n.includes("crop") || n.includes("fitted")) return "Crop & Fitted Tops";
  if (n.includes("oversized")) return "Oversized T-Shirts";
  if (n.includes("hoodie") || n.includes("sweatshirt")) {
    return "Hoodies & Sweatshirts";
  }
  if (product.category === "Jackets") return "Jackets & Winter Wear";
  if (product.category === "Shirts") return "Shirts & Formal Tops";
  if (n.includes("graphic") || n.includes("baby") || n.includes("tee")) {
    return "Baby & Graphic Tees";
  }
  return "Jackets & Winter Wear";
}

function inferBrand(product: Product): string {
  if (product.brand) return product.brand;
  if (product.styleCategories.includes("Traditional")) return "Vael Heritage";
  if (product.styleCategories.includes("Sportswear") && product.category === "Tops") {
    return "Vael Active";
  }
  if (product.category === "Dresses") return "Vael Evening";
  if (product.category === "Jeans") return "Vael Denim";
  return "Vael Atelier";
}

export const PRODUCTS: Product[] = [...USER_PROVIDED_PRODUCTS, ...BASE_PRODUCTS].map(
  (product) => ({
    ...product,
    brand: inferBrand(product),
    department: inferDepartment(product),
    subCategory: inferSubCategory(product),
  }),
);

export function formatPrice(amount: number, currency: "$" | "₹" = "$"): string {
  if (currency === "₹") {
    return `₹${amount.toLocaleString("en-IN")}`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

export interface BagTotalsSummary {
  usdSubtotal: number;
  inrSubtotal: number;
  shippingCurrency: "$" | "₹";
  standardShipping: number;
  expressShipping: number;
  shippingCost: number;
  subtotalText: string;
  shippingText: string;
  totalText: string;
  remainingForFree: number;
  remainingText: string;
  freeProgress: number;
  isFreeStandard: boolean;
}

export function summarizeBagTotals(
  items: ReadonlyArray<{ product: Pick<Product, "price" | "currency">; quantity: number }>,
  shippingMode: "standard" | "express" = "standard",
): BagTotalsSummary {
  let usdSubtotal = 0;
  let inrSubtotal = 0;

  for (const item of items) {
    const lineTotal = item.product.price * item.quantity;
    if (item.product.currency === "₹") {
      inrSubtotal += lineTotal;
    } else {
      usdSubtotal += lineTotal;
    }
  }

  const onlyInr = inrSubtotal > 0 && usdSubtotal === 0;
  const shippingCurrency: "$" | "₹" = onlyInr ? "₹" : "$";
  const threshold = onlyInr ? 1500 : 150;
  const activeSubtotal = onlyInr ? inrSubtotal : usdSubtotal;
  const isFreeStandard = activeSubtotal >= threshold;
  const standardShipping = isFreeStandard ? 0 : onlyInr ? 99 : 15;
  const expressShipping = onlyInr ? 199 : 22;
  const shippingCost = shippingMode === "express" ? expressShipping : standardShipping;

  const formatCombined = (usd: number, inr: number) => {
    if (usd > 0 && inr > 0) {
      return `${formatPrice(usd, "$")} + ${formatPrice(inr, "₹")}`;
    }
    if (inr > 0) {
      return formatPrice(inr, "₹");
    }
    return formatPrice(usd, "$");
  };

  const totalUsd = usdSubtotal + (shippingCurrency === "$" ? shippingCost : 0);
  const totalInr = inrSubtotal + (shippingCurrency === "₹" ? shippingCost : 0);
  const remainingForFree = Math.max(0, threshold - activeSubtotal);

  return {
    usdSubtotal,
    inrSubtotal,
    shippingCurrency,
    standardShipping,
    expressShipping,
    shippingCost,
    subtotalText: formatCombined(usdSubtotal, inrSubtotal),
    shippingText:
      shippingCost === 0 ? "Free" : formatPrice(shippingCost, shippingCurrency),
    totalText: formatCombined(totalUsd, totalInr),
    remainingForFree,
    remainingText: formatPrice(remainingForFree, shippingCurrency),
    freeProgress: Math.min(100, (activeSubtotal / threshold) * 100),
    isFreeStandard,
  };
}

export function getDiscountPercent(product: Product): number | null {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) {
    return null;
  }
  return Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100,
  );
}

export function getCatalogFilterOptions() {
  const brandSet = new Set<string>();
  const sizeSet = new Set<string>();
  const colorMap = new Map<string, string>();
  const subCatCounts = new Map<ProductSubCategory, number>();

  for (const p of PRODUCTS) {
    if (p.brand) brandSet.add(p.brand);
    for (const s of p.sizes) sizeSet.add(s);
    const cols = p.colors?.length ? p.colors : [{ name: p.colorName, hex: p.colorHex }];
    for (const c of cols) {
      const cname = c.name?.trim();
      if (cname && !colorMap.has(cname)) colorMap.set(cname, c.hex);
    }
    if (p.subCategory) {
      subCatCounts.set(p.subCategory, (subCatCounts.get(p.subCategory) ?? 0) + 1);
    }
  }

  return {
    brands: [...brandSet],
    sizes: [...sizeSet],
    colors: [...colorMap.entries()].map(([name, hex]) => ({ name, hex })),
    subCatCounts,
  };
}

function inferredSilhouette(product: Product): ProductSilhouette {
  if (product.silhouette) return product.silhouette;
  const n = product.name.toLowerCase();
  if (n.includes("oversized")) return "oversized-tee";
  if (product.category === "Dresses") return "dress";
  if (product.category === "Jeans") return "denim";
  if (n.includes("kurta") || n.includes("tunic") || product.styleCategories.includes("Traditional")) {
    return product.category === "Jackets" ? "jacket" : "kurta";
  }
  if (n.includes("polo")) return "polo";
  if (product.category === "Shirts") {
    return product.styleCategories.includes("Formal") ? "formal-shirt" : "tee";
  }
  if (n.includes("hoodie")) return "hoodie";
  if (n.includes("trench") || n.includes("overcoat")) return "coat";
  if (product.category === "Jackets") return "jacket";
  if (product.railKind === "knit") return "knit";
  if (product.styleCategories.includes("Sportswear")) return "active";
  return "tee";
}

function colorToneFamily(hex: string): "dark" | "light" | "warm" | "cool" {
  const cleaned = hex.replace("#", "");
  if (cleaned.length !== 6) return "warm";
  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  if (lum < 0.28) return "dark";
  if (lum > 0.78) return "light";
  return r >= b ? "warm" : "cool";
}

export function getSimilarProducts(product: Product, limit = 4): Product[] {
  const targetSil = inferredSilhouette(product);
  const targetTone = colorToneFamily(product.colorHex);
  const targetFit =
    product.fit ?? (targetSil === "oversized-tee" ? "oversized" : "regular");

  const scored = PRODUCTS.filter((candidate) => candidate.id !== product.id).map(
    (candidate) => {
      let score = 0;
      const candSil = inferredSilhouette(candidate);
      const candFit =
        candidate.fit ?? (candSil === "oversized-tee" ? "oversized" : "regular");

      if (candSil === targetSil) {
        score += 55;
      } else if (
        (targetSil === "oversized-tee" && candSil === "tee") ||
        (targetSil === "tee" && candSil === "oversized-tee") ||
        (targetSil === "coat" && candSil === "jacket") ||
        (targetSil === "jacket" && candSil === "coat")
      ) {
        score += 24;
      }

      if (candidate.category === product.category) {
        score += 25;
      }

      if (candFit === targetFit) {
        score += 18;
      }

      const sharedStyles = candidate.styleCategories.filter((s) =>
        product.styleCategories.includes(s),
      ).length;
      score += sharedStyles * 12;

      if (colorToneFamily(candidate.colorHex) === targetTone) {
        score += 8;
      }

      const priceDiffRatio =
        Math.abs(candidate.price - product.price) / Math.max(1, product.price);
      if (priceDiffRatio <= 0.35) score += 10;
      else if (priceDiffRatio <= 0.6) score += 5;

      return { candidate, score };
    },
  );

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.candidate.rating - a.candidate.rating ||
      a.candidate.price - b.candidate.price,
  );

  return scored.slice(0, limit).map((entry) => entry.candidate);
}

export function getSimilarSubtitle(product: Product): string {
  const sil = inferredSilhouette(product);
  const labelMap: Record<ProductSilhouette, string> = {
    "oversized-tee": "Similar Oversized T-Shirts & Relaxed Fits",
    tee: "Similar Casual Tees & Everyday Tops",
    polo: "Similar Polos & Casual Shirting",
    "formal-shirt": "Similar Formal Shirts & Tailored Shirting",
    knit: "Similar Knitwear & Layered Staples",
    hoodie: "Similar Hoodies & Heavy Fleece",
    dress: "Similar Dresses & Evening Silhouettes",
    jacket: "Similar Jackets & Tailored Layers",
    coat: "Similar Coats & Longline Outerwear",
    denim: "Similar Selvedge & Relaxed Denim",
    kurta: "Similar Traditional & Festive Silhouettes",
    active: "Similar Sportswear & Active Layers",
  };
  return `${labelMap[sil]} · Matched by category, style, tone & price range`;
}

export function getComplementaryProducts(
  product: Product,
  limit = 4,
): Product[] {
  const desiredCategories: Record<ProductCategory, ProductCategory[]> = {
    Tops: ["Jeans", "Jackets", "Shirts"],
    Shirts: ["Jeans", "Jackets", "Tops"],
    Jeans: ["Tops", "Shirts", "Jackets"],
    Dresses: ["Jackets", "Shirts"],
    Jackets: ["Jeans", "Tops", "Shirts", "Dresses"],
  };

  const targetCategories = desiredCategories[product.category];
  const dept = product.department ?? "Unisex";

  const scored = PRODUCTS.filter(
    (c) => c.id !== product.id && c.category !== product.category,
  ).map((candidate) => {
    let score = 0;
    const catIdx = targetCategories.indexOf(candidate.category);
    if (catIdx === 0) score += 50;
    else if (catIdx === 1) score += 35;
    else if (catIdx >= 2) score += 20;

    const candDept = candidate.department ?? "Unisex";
    if (dept === "Unisex" || candDept === "Unisex" || dept === candDept) {
      score += 20;
    }

    const sharedStyles = candidate.styleCategories.filter((s) =>
      product.styleCategories.includes(s),
    ).length;
    score += sharedStyles * 15;

    return { candidate, score };
  });

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.candidate.rating - a.candidate.rating ||
      a.candidate.price - b.candidate.price,
  );

  return scored.slice(0, limit).map((e) => e.candidate);
}

export const RAIL_ITEMS = PRODUCTS.filter((p) => p.onRail);

export function getRailItemsForStyle(style: StyleCategory): Product[] {
  const railPool = PRODUCTS.filter((p) => p.onRail);
  if (style === "All") {
    const featured = railPool.filter((p) => p.featuredOnDefaultRail);
    return featured.length > 0 ? featured : railPool.slice(0, 10);
  }
  const matching = railPool.filter((p) => p.styleCategories.includes(style));
  if (matching.length > 0) return matching;
  return PRODUCTS.filter((p) => p.styleCategories.includes(style));
}

export function matchVoiceToStyleCategory(transcript: string): StyleCategory | null {
  const clean = transcript.trim().toLowerCase();
  if (!clean) return null;
  for (const meta of STYLE_CATEGORIES) {
    if (clean === meta.id.toLowerCase() || clean === meta.label.toLowerCase()) {
      return meta.id;
    }
    if (meta.keywords.some((kw) => clean.includes(kw))) {
      return meta.id;
    }
  }
  return null;
}

function countByCategory(category: ProductCategory): string {
  const count = PRODUCTS.filter((p) => p.category === category).length;
  return `${count} ${count === 1 ? "piece" : "pieces"}`;
}

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "Tops",
    label: "Tops & Knitwear",
    description: "Heavyweight jerseys, oversized tees, hoodies, and lambswool knits.",
    image:
      "https://cdn.21st.dev/assets/mirror/14/1485bf44725b18fcdba71bfae54d67d648ab3bff4b24215a042c0cc4c895a2e6.webp",
    isCutout: true,
    countLabel: countByCategory("Tops"),
  },
  {
    id: "Shirts",
    label: "Shirts & Kurtas",
    description: "Japanese oxford weaves, formal poplin, polos, and handloom kurtas.",
    image:
      "https://cdn.21st.dev/assets/mirror/47/470a7723cef068f81e8a4c09d1ab3f8630c61b734c2168b10f3858e45efbf31f.webp",
    isCutout: true,
    countLabel: countByCategory("Shirts"),
  },
  {
    id: "Jeans",
    label: "Denim & Jeans",
    description: "Shuttle-loomed Okayama selvedge and ozone-washed silhouettes.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    countLabel: countByCategory("Jeans"),
  },
  {
    id: "Dresses",
    label: "Dresses",
    description: "Bias-cut liquid mulberry silk, satin eveningwear, and pleated columns.",
    image:
      "https://images.unsplash.com/photo-1599672825864-9f44ebac59d1?auto=format&fit=crop&w=900&q=80",
    countLabel: countByCategory("Dresses"),
  },
  {
    id: "Jackets",
    label: "Jackets & Coats",
    description: "Gabardine trenches, tailored blazers, wool blousons, and lambskin.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    countLabel: countByCategory("Jackets"),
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
