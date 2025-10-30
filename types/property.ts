export type Property = {
  id: string;
  title: string;
  description: string;
  type: 'sale' | 'rent';
  price: number; // AED; if rent, per year
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  location: string; // district
  latitude: number;
  longitude: number;
  images: string[];
  agent: {
    name: string;
    phone: string; // e.g., +971...
    whatsappUrl: string;
    telegramUrl: string;
  };
};
