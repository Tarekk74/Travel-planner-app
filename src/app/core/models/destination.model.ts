export interface Destination {
  id: number;
  name: string;
  country: string;
  city?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  categories: DestinationCategory[];
  imageUrl?: string;
  averageRating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export enum DestinationCategory {
  BEACH = 'BEACH',
  MOUNTAIN = 'MOUNTAIN',
  CITY = 'CITY',
  HISTORICAL = 'HISTORICAL',
  NATURE = 'NATURE',
  ADVENTURE = 'ADVENTURE',
  CULTURAL = 'CULTURAL',
  RELAXATION = 'RELAXATION'
}

export interface DestinationRequest {
  name: string;
  country: string;
  city?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  categories: DestinationCategory[];
  imageUrl?: string;
}