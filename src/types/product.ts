export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  images: string[];
}

export interface ProductSize {
  id: string;
  name: string;
  bust: string;
  waist: string;
  hips: string;
  inStock: boolean;
}

export interface MeasurementField {
  id: string;
  label: string;
  labelZh: string;
  placeholder: string;
  unit: string;
  required: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameZh: string;
  category: "latin" | "ballroom";
  price: number;
  currency: string;
  description: string;
  descriptionZh: string;
  materials: string;
  materialsZh: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  images: string[];
  video?: string;
  isCustom: boolean;
  measurementFields?: MeasurementField[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  customMeasurements?: Record<string, string>;
  price: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  currency: string;
}