// ============================================================================
// WESTIQ — SINGLE SOURCE OF TRUTH FOR PRODUCT PHOTOGRAPHY & SPECS
// Swap any `image` URL with your own shop photo from `/public/images/...`
// Example: image: "/images/oversized-tee.jpg"
// ============================================================================

export const HERO_FEATURED = [
  {
    id: "tshirt",
    label: "Oversized Tee",
    spec: "240 GSM Combed Cotton",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mug",
    label: "Ceramic Mug",
    spec: "325ml AAA Sublimation",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "keychain",
    label: "Acrylic Keychain",
    spec: "4mm Laser-Cut UV",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "frame",
    label: "Photo Frame",
    spec: "Teak Wood • Lustre Print",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=900&q=80",
  },
];

export const PRODUCT_TYPES = {
  tshirt: {
    id: "tshirt",
    name: "Oversized T-Shirt",
    shortName: "T-Shirt",
    category: "T-Shirts",
    basePrice: 399,
    mrp: 699,
    spec: "240 GSM Combed Cotton • DTF",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Warm Paper", hex: "#F6F4EF" },
      { name: "Ink Black", hex: "#121212" },
      { name: "Stone Grey", hex: "#D6D1C7" },
    ],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  mug: {
    id: "mug",
    name: "Ceramic Coffee Mug",
    shortName: "Coffee Mug",
    category: "Cups & Mugs",
    basePrice: 249,
    mrp: 449,
    spec: "325ml AAA Ceramic • Sublimation",
    sizes: ["325ml Standard"],
    colors: [
      { name: "Porcelain White", hex: "#FFFFFF" },
      { name: "Matte Black", hex: "#121212" },
    ],
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
  },
  keychain: {
    id: "keychain",
    name: "Acrylic Keychain",
    shortName: "Keychain",
    category: "Keychains",
    basePrice: 99,
    mrp: 199,
    spec: "4mm Cast Acrylic • UV Print",
    sizes: ["2.5 × 2.5 in"],
    colors: [
      { name: "Crystal Clear", hex: "#ECEAE4" },
      { name: "Smoked Onyx", hex: "#1E1E1E" },
    ],
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80",
  },
  frame: {
    id: "frame",
    name: "Wooden Photo Frame",
    shortName: "Photo Frame",
    category: "Photo Frames",
    basePrice: 349,
    mrp: 599,
    spec: "Matte Wood • 300 GSM Lustre",
    sizes: ["6 × 8 in", "8 × 12 in", "12 × 16 in"],
    colors: [
      { name: "Natural Teak", hex: "#8B5A2B" },
      { name: "Gallery Black", hex: "#121212" },
    ],
    image:
      "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=900&q=80",
  },
};

export const LOOKBOOK_FEATURED = [
  {
    id: "cat-tee-oversized",
    type: "tshirt",
    title: "240 GSM Oversized Tee",
    subtitle: "Bio-washed combed cotton. Crack-proof DTF print.",
    price: 399,
    mrp: 699,
    defaultColor: "Warm Paper",
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "cat-mug-classic",
    type: "mug",
    title: "Sublimation Ceramic Mug",
    subtitle: "325ml AAA grade. Dishwasher & microwave safe.",
    price: 249,
    mrp: 449,
    defaultColor: "Porcelain White",
    image:
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-frame-teak",
    type: "frame",
    title: "Matte Wooden Photo Frame",
    subtitle: "300 GSM archival lustre paper behind clear acrylic.",
    price: 349,
    mrp: 599,
    defaultColor: "Natural Teak",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
  },
];

export const CATALOG_PRODUCTS = [
  {
    id: "cat-tee-oversized",
    type: "tshirt",
    category: "T-Shirts",
    title: "240 GSM Oversized Drop-Shoulder Tee",
    subtitle: "Combed cotton • Wash-proof HD DTF",
    price: 399,
    mrp: 699,
    defaultColor: "Warm Paper",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-tee-black",
    type: "tshirt",
    category: "T-Shirts",
    title: "Heavyweight Jet Black Tee",
    subtitle: "240 GSM • High-opacity white & colour ink",
    price: 449,
    mrp: 799,
    defaultColor: "Ink Black",
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-mug-classic",
    type: "mug",
    category: "Cups & Mugs",
    title: "Glossy Ceramic Photo Mug",
    subtitle: "325ml • Edge-to-edge sublimation",
    price: 249,
    mrp: 449,
    defaultColor: "Porcelain White",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-mug-matte",
    type: "mug",
    category: "Cups & Mugs",
    title: "Studio Matte Stoneware Mug",
    subtitle: "325ml • Minimalist wrap print",
    price: 299,
    mrp: 499,
    defaultColor: "Matte Black",
    image:
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-key-acrylic",
    type: "keychain",
    category: "Keychains",
    title: "Laser-Cut Acrylic Keychain",
    subtitle: "4mm cast acrylic • Double-sided UV",
    price: 99,
    mrp: 199,
    defaultColor: "Crystal Clear",
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-frame-teak",
    type: "frame",
    category: "Photo Frames",
    title: "Matte Teak Wood Photo Frame",
    subtitle: "300 GSM lustre print • Wall & desk mount",
    price: 349,
    mrp: 599,
    defaultColor: "Natural Teak",
    image:
      "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-frame-gallery",
    type: "frame",
    category: "Photo Frames",
    title: "Gallery Black Wall Frame",
    subtitle: "Matte wood profile • Archival print",
    price: 399,
    mrp: 699,
    defaultColor: "Gallery Black",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-combo-trio",
    type: "combo",
    category: "Gift Combos",
    title: "Signature Trio Gift Box",
    subtitle: "1 Custom Tee + 1 Ceramic Mug + 1 Keychain",
    price: 599,
    mrp: 1147,
    defaultColor: "Warm Paper + Porcelain",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
  },
];

export const COMBO_BANNER_ITEM = {
  id: "combo-bestseller-599",
  type: "combo",
  title: "Signature Trio Gift Box",
  subtitle: "1 Custom Oversized T-Shirt + 1 Ceramic Mug + 1 Acrylic Keychain",
  price: 599,
  mrp: 1147,
  color: "Warm Paper + Porcelain",
  size: "L",
  customText: "Gift Box",
  image:
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80",
};

export const STUDIO_SPECS = [
  {
    num: "01",
    title: "240 GSM Combed Cotton",
    detail:
      "Bio-washed, pre-shrunk drop-shoulder blanks with high-opacity DTF prints that survive 50+ machine washes without cracking.",
  },
  {
    num: "02",
    title: "Sublimation Ceramic Mugs",
    detail:
      "325ml AAA-grade ceramic coated for edge-to-edge thermal transfer. Microwave and dishwasher safe with zero colour fade.",
  },
  {
    num: "03",
    title: "Laser-Cut Acrylic Keychains",
    detail:
      "4mm crystal-clear cast acrylic precision-cut to shape, UV-cured on both sides with a brushed stainless steel clasp.",
  },
  {
    num: "04",
    title: "Matte Wooden Frames",
    detail:
      "Seasoned teak and gallery-black profiles paired with 300 GSM archival lustre prints and shatter-resistant acrylic glass.",
  },
];
