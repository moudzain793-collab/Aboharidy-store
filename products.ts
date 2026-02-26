export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: "ملابس" | "أحذية";
  badge?: string;
  sizes: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "قميص كلاسيكي قطن مصري",
    price: 450,
    originalPrice: 600,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80",
    category: "ملابس",
    badge: "خصم 25%",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "بنطلون جينز سليم فيت",
    price: 550,
    image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500&q=80",
    category: "ملابس",
    sizes: ["30", "32", "34", "36"],
  },
  {
    id: 3,
    name: "حذاء رياضي أنيق",
    price: 780,
    originalPrice: 950,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    category: "أحذية",
    badge: "الأكثر مبيعاً",
    sizes: ["40", "41", "42", "43", "44"],
  },
  {
    id: 4,
    name: "جاكيت جلد طبيعي",
    price: 1200,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    category: "ملابس",
    sizes: ["M", "L", "XL"],
  },
  {
    id: 5,
    name: "حذاء كلاسيكي جلد",
    price: 890,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&q=80",
    category: "أحذية",
    sizes: ["39", "40", "41", "42", "43"],
  },
  {
    id: 6,
    name: "تيشيرت بولو فاخر",
    price: 320,
    originalPrice: 400,
    image: "https://images.unsplash.com/photo-1625910513413-5fc42c50880d?w=500&q=80",
    category: "ملابس",
    badge: "جديد",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 7,
    name: "حذاء سنيكرز عصري",
    price: 650,
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&q=80",
    category: "أحذية",
    sizes: ["40", "41", "42", "43"],
  },
  {
    id: 8,
    name: "بلوفر صوف شتوي",
    price: 480,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cda3a36?w=500&q=80",
    category: "ملابس",
    sizes: ["M", "L", "XL"],
  },
];