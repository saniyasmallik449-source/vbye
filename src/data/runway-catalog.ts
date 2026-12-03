export interface RunwayVariant {
  id: number;
  a: boolean;
  o: string[];
}

export interface RunwayProduct {
  id: string;
  name: string;
  vendor: string;
  type: string;
  price: number;
  image: string;
  width: number;
  height: number;
  sheetHeight: number;
  optionLegend: string;
  sizes: string[];
  variants: RunwayVariant[];
  url: string;
}

export interface RunwayPin {
  number: 1 | 2 | 3;
  productName: string;
  left: string;
  top: string;
}

export interface RunwayPieceRef {
  productId: string;
  tag?: string;
}

export interface RunwayLook {
  index: number;
  key: string;
  numberLabel: string;
  name: string;
  description: string;
  src640: string;
  src1080: string;
  piecesLabel: string;
  pieces: RunwayPieceRef[];
  pins: RunwayPin[];
}

export const RUNWAY_SECTION_ID = "template--28035983671601__the_runway_wdM8BG";

export const RUNWAY_CATALOG_SOURCE =
  "https://nike-makknzjs.myshopify.com/pages/runway";

export const RUNWAY_PRODUCTS: Record<string, RunwayProduct> = {
  "tatum-5-orbit-copy": {
    id: "tatum-5-orbit-copy",
    name: "Air Jordan 12 Retro",
    vendor: "Nikey | Password: 1",
    type: "From the original lookbook",
    price: 149.0,
    image:
      "https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp",
    width: 400,
    height: 400,
    sheetHeight: 160,
    optionLegend: "Shoe size",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    variants: [
      { id: 57015167025457, a: true, o: ["40"] },
      { id: 57015167058225, a: true, o: ["41"] },
      { id: 57015167090993, a: true, o: ["42"] },
      { id: 57015167123761, a: true, o: ["43"] },
      { id: 57015167156529, a: true, o: ["44"] },
      { id: 57015167189297, a: true, o: ["45"] },
      { id: 57015167222065, a: true, o: ["46"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy",
  },
  tshirt: {
    id: "tshirt",
    name: "Tshirt",
    vendor: "Nike",
    type: "From the original lookbook",
    price: 199.0,
    image: "https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp",
    width: 400,
    height: 563,
    sheetHeight: 225,
    optionLegend: "Size",
    sizes: ["S", "L", "M", "XL"],
    variants: [
      { id: 56835911582001, a: true, o: ["S"] },
      { id: 56835911614769, a: true, o: ["L"] },
      { id: 56835911647537, a: true, o: ["M"] },
      { id: 56835911680305, a: true, o: ["XL"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/tshirt",
  },
  sweatshirt: {
    id: "sweatshirt",
    name: "Sweatshirt",
    vendor: "Nike",
    type: "From the original lookbook",
    price: 199.0,
    image:
      "https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp",
    width: 400,
    height: 581,
    sheetHeight: 232,
    optionLegend: "Size",
    sizes: ["S", "L", "M", "XL"],
    variants: [
      { id: 56835806396721, a: true, o: ["S"] },
      { id: 56835806429489, a: true, o: ["L"] },
      { id: 56835806462257, a: true, o: ["M"] },
      { id: 56835806495025, a: true, o: ["XL"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/sweatshirt",
  },
  "tatum-5-orbit": {
    id: "tatum-5-orbit",
    name: "Tatum 5 Orbit",
    vendor: "Nikey | Password: 1",
    type: "From the original lookbook",
    price: 149.0,
    image:
      "https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp",
    width: 400,
    height: 400,
    sheetHeight: 160,
    optionLegend: "Shoe size",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    variants: [
      { id: 57015166730545, a: true, o: ["40"] },
      { id: 57015166763313, a: true, o: ["41"] },
      { id: 57015166796081, a: true, o: ["42"] },
      { id: 57015166828849, a: true, o: ["43"] },
      { id: 57015166861617, a: true, o: ["44"] },
      { id: 57015166894385, a: true, o: ["45"] },
      { id: 57015166927153, a: true, o: ["46"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/tatum-5-orbit",
  },
  "hoodie-black": {
    id: "hoodie-black",
    name: "Hoodie Black",
    vendor: "Nike",
    type: "From the original lookbook",
    price: 199.0,
    image:
      "https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp",
    width: 400,
    height: 536,
    sheetHeight: 214,
    optionLegend: "Size",
    sizes: ["S", "L", "M", "XL"],
    variants: [
      { id: 56836251681073, a: true, o: ["S"] },
      { id: 56836251713841, a: true, o: ["L"] },
      { id: 56836251746609, a: true, o: ["M"] },
      { id: 56836251779377, a: true, o: ["XL"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/hoodie-black",
  },
  "sweatshirt-plus": {
    id: "sweatshirt-plus",
    name: "Sweatshirt Plus",
    vendor: "Nike",
    type: "From the original lookbook",
    price: 199.0,
    image:
      "https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp",
    width: 400,
    height: 610,
    sheetHeight: 244,
    optionLegend: "Size",
    sizes: ["S", "L", "M", "XL"],
    variants: [
      { id: 56836143743281, a: true, o: ["S"] },
      { id: 56836143776049, a: true, o: ["L"] },
      { id: 56836143808817, a: true, o: ["M"] },
      { id: 56836143841585, a: true, o: ["XL"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/sweatshirt-plus",
  },
  hoodie: {
    id: "hoodie",
    name: "Hoodie",
    vendor: "Nike",
    type: "From the original lookbook",
    price: 199.0,
    image: "https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp",
    width: 400,
    height: 555,
    sheetHeight: 222,
    optionLegend: "Size",
    sizes: ["S", "L", "M", "XL"],
    variants: [
      { id: 56836002185521, a: true, o: ["S"] },
      { id: 56836002218289, a: true, o: ["L"] },
      { id: 56836002251057, a: true, o: ["M"] },
      { id: 56836002283825, a: true, o: ["XL"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/hoodie",
  },
  "air-jordan-12-retro-copy": {
    id: "air-jordan-12-retro-copy",
    name: "Luka 5",
    vendor: "Nikey | Password: 1",
    type: "From the original lookbook",
    price: 149.0,
    image:
      "https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp",
    width: 400,
    height: 400,
    sheetHeight: 160,
    optionLegend: "Shoe size",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    variants: [
      { id: 57015176364337, a: true, o: ["40"] },
      { id: 57015176397105, a: true, o: ["41"] },
      { id: 57015176429873, a: true, o: ["42"] },
      { id: 57015176462641, a: true, o: ["43"] },
      { id: 57015176495409, a: true, o: ["44"] },
      { id: 57015176528177, a: true, o: ["45"] },
      { id: 57015176560945, a: true, o: ["46"] },
    ],
    url: "https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy",
  },
};

export const RUNWAY_LOOKS: RunwayLook[] = [
  {
    index: 0,
    key: "bndthK",
    numberLabel: "01",
    name: "The City Edit",
    description: "A charcoal knit and easy denim.",
    src640: "https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp",
    src1080:
      "https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp",
    piecesLabel: "3 pieces",
    pieces: [
      { productId: "tatum-5-orbit-copy" },
      { productId: "tshirt" },
      { productId: "sweatshirt" },
    ],
    pins: [
      { number: 1, productName: "Air Jordan 12 Retro", left: "47%", top: "27%" },
      { number: 2, productName: "Tshirt", left: "48%", top: "58%" },
      { number: 3, productName: "Sweatshirt", left: "45%", top: "96%" },
    ],
  },
  {
    index: 1,
    key: "XckgG6",
    numberLabel: "02",
    name: "Gallery Opening",
    description: "A clean white tee and relaxed denim.",
    src640: "https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp",
    src1080:
      "https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp",
    piecesLabel: "3 pieces",
    pieces: [
      { productId: "tatum-5-orbit" },
      { productId: "hoodie-black", tag: "New" },
      { productId: "tshirt" },
    ],
    pins: [
      { number: 1, productName: "Tatum 5 Orbit", left: "50%", top: "28%" },
      { number: 2, productName: "Hoodie Black", left: "48%", top: "58%" },
      { number: 3, productName: "Tshirt", left: "45%", top: "88%" },
    ],
  },
  {
    index: 2,
    key: "rLfAhC",
    numberLabel: "03",
    name: "Gallery Opening",
    description: "Olive knitwear. A grounded palette.",
    src640: "https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp",
    src1080:
      "https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp",
    piecesLabel: "3 pieces",
    pieces: [
      { productId: "sweatshirt-plus" },
      { productId: "tatum-5-orbit", tag: "New" },
      { productId: "tshirt" },
    ],
    pins: [
      { number: 1, productName: "Sweatshirt Plus", left: "50%", top: "28%" },
      { number: 2, productName: "Tatum 5 Orbit", left: "48%", top: "58%" },
      { number: 3, productName: "Tshirt", left: "45%", top: "88%" },
    ],
  },
  {
    index: 3,
    key: "FKg67q",
    numberLabel: "04",
    name: "Studio Day",
    description: "Black, white and laid-back denim.",
    src640: "https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp",
    src1080:
      "https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp",
    piecesLabel: "3 pieces",
    pieces: [
      { productId: "hoodie-black" },
      { productId: "tatum-5-orbit-copy" },
      { productId: "tshirt" },
    ],
    pins: [
      { number: 1, productName: "Hoodie Black", left: "50%", top: "28%" },
      { number: 2, productName: "Air Jordan 12 Retro", left: "48%", top: "58%" },
      { number: 3, productName: "Tshirt", left: "45%", top: "88%" },
    ],
  },
  {
    index: 4,
    key: "8KREEE",
    numberLabel: "05",
    name: "Studio Day",
    description: "Burgundy layers. A tailored perspective.",
    src640: "https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp",
    src1080:
      "https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp",
    piecesLabel: "3 pieces",
    pieces: [
      { productId: "sweatshirt" },
      { productId: "tatum-5-orbit" },
      { productId: "tshirt" },
    ],
    pins: [
      { number: 1, productName: "Sweatshirt", left: "50%", top: "28%" },
      { number: 2, productName: "Tatum 5 Orbit", left: "48%", top: "58%" },
      { number: 3, productName: "Tshirt", left: "45%", top: "88%" },
    ],
  },
  {
    index: 5,
    key: "N3bfm9",
    numberLabel: "06",
    name: "Studio Day",
    description: "A grey crew and your favourite denim.",
    src640: "https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp",
    src1080:
      "https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp",
    piecesLabel: "3 pieces",
    pieces: [
      { productId: "hoodie" },
      { productId: "air-jordan-12-retro-copy" },
      { productId: "tshirt" },
    ],
    pins: [
      { number: 1, productName: "Hoodie", left: "50%", top: "28%" },
      { number: 2, productName: "Luka 5", left: "48%", top: "58%" },
      { number: 3, productName: "Tshirt", left: "45%", top: "88%" },
    ],
  },
];

export const RUNWAY_CATALOG_JSON = {
  source: RUNWAY_CATALOG_SOURCE,
  looks: RUNWAY_LOOKS.map((look) => ({
    name: look.name,
    description: look.description,
    image: look.src1080,
    products: look.pieces.map((p) => p.productId),
  })),
  items: Object.values(RUNWAY_PRODUCTS).map((item) => ({
    id: item.id,
    name: item.name,
    type: item.type,
    price: item.price,
    image: item.image,
    sizes: item.sizes,
    variants: item.variants,
    url: item.url,
  })),
};
