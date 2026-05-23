import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "crystal-latin-dress",
    name: "Crystal Latin Dress",
    nameZh: "水晶拉丁舞裙",
    category: "latin",
    price: 599,
    currency: "USD",
    description: "Stunning competition Latin dress featuring multi-layer skirt with crystal embellishments. Made with high-quality stretch fabric for maximum flexibility and comfort during intense dance routines.",
    descriptionZh: "令人惊艳的比赛拉丁舞裙，具有多层裙摆和水钻装饰。采用高品质弹力面料制作，最大程度地提高舞蹈动作的灵活性和舒适度。",
    materials: "4-way stretch fabric, crystal embellishments, hand-sewn sequins, breathable lining",
    materialsZh: "四面弹面料、水钻装饰、手工缝制亮片、透气内衬",
    colors: [
      { id: "black-gold", name: "Black/Gold", hex: "#1a1a1a", images: [] },
      { id: "red-black", name: "Red/Black", hex: "#8b0000", images: [] },
      { id: "purple-black", name: "Purple/Black", hex: "#4b0082", images: [] },
    ],
    sizes: [
      { id: "xs", name: "XS", bust: "30-32", waist: "24-26", hips: "32-34", inStock: true },
      { id: "s", name: "S", bust: "32-34", waist: "26-28", hips: "34-36", inStock: true },
      { id: "m", name: "M", bust: "34-36", waist: "28-30", hips: "36-38", inStock: true },
      { id: "l", name: "L", bust: "36-38", waist: "30-32", hips: "38-40", inStock: false },
    ],
    images: [],
    isCustom: false,
  },
  {
    id: "2",
    slug: "elegant-ballroom-gown",
    name: "Elegant Ballroom Gown",
    nameZh: "优雅摩登舞裙",
    category: "ballroom",
    price: 699,
    currency: "USD",
    description: "Elegant ballroom competition gown with flowing silhouette and delicate beadwork. Features a graceful train and secure structured bodice for confident movement.",
    descriptionZh: "优雅的摩登比赛舞裙，流动的轮廓和精致的珠饰。特色的裙摆和结构稳固的紧身胸衣，让您在舞动时充满自信。",
    materials: "Silk blend fabric, hand-sewn beads, structured bodice, built-in bra",
    materialsZh: "丝绸混纺面料、手工缝制珠饰、结构紧身胸衣、内置胸罩",
    colors: [
      { id: "navy-silver", name: "Navy/Silver", hex: "#000080", images: [] },
      { id: "burgundy-gold", name: "Burgundy/Gold", hex: "#800020", images: [] },
      { id: "black-silver", name: "Black/Silver", hex: "#1a1a1a", images: [] },
    ],
    sizes: [
      { id: "xs", name: "XS", bust: "30-32", waist: "24-26", hips: "32-34", inStock: true },
      { id: "s", name: "S", bust: "32-34", waist: "26-28", hips: "34-36", inStock: true },
      { id: "m", name: "M", bust: "34-36", waist: "28-30", hips: "36-38", inStock: true },
      { id: "l", name: "L", bust: "36-38", waist: "30-32", hips: "38-40", inStock: true },
    ],
    images: [],
    isCustom: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: "latin" | "ballroom"): Product[] {
  return products.filter((p) => p.category === category);
}