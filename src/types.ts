export interface SurroundingService {
  nameAr: string;
  nameEn: string;
  distanceAr: string;
  distanceEn: string;
  type: 'school' | 'hospital' | 'mall' | 'mosque' | 'beach' | 'park' | 'restaurant';
}

export interface Property {
  id: string;
  titleAr: string;
  titleEn: string;
  type: 'apartment' | 'villa' | 'office' | 'chalet';
  purpose?: 'sale' | 'rent';
  price: number; // in EGP
  locationAr: string;
  locationEn: string;
  districtAr: string;
  districtEn: string;
  area: number; // in sqm
  bedrooms: number;
  bathrooms: number;
  descriptionAr: string;
  descriptionEn: string;
  images: string[]; // URLs or base64
  agentId: string;
  agentName: string;
  agentPhone: string;
  isFeatured?: boolean;
  lat: number; // mock coordinates (0 to 100 on mock SVG canvas)
  lng: number; // mock coordinates (0 to 100 on mock SVG canvas)
  amenitiesAr: string[];
  amenitiesEn: string[];
  surroundingServices: SurroundingService[];
  viewsCount: number;
  createdAt: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'agent';
  favorites: string[]; // List of property IDs
}

export type Language = 'ar' | 'en';
