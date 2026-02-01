export interface Destination {
  id: number;
  name: string;
  description: string;
  country: string;
  capital?: string;
  city?: string;
  region?: string;
  population?: number;
  currency?: string;
  imageUrl?: string;
  categories?: DestinationCategory[];
  approved?: boolean;
  rating?: number;
}

export interface DestinationRequest {
  name: string;
  description: string;
  country: string;
  capital?: string;
  city?: string;
  region?: string;
  population?: number;
  category?: DestinationCategory;
  currency?: string;
  imageUrl?: string;
  flagUrl?: string;
  categories?: DestinationCategory[];
}

export interface DestinationSuggestion {
  country: string;
  capital: string | null;
  region: string;
  population: number;
  currency: string | null;
  profileImageUrl: string;
}

export enum DestinationCategory {
  BEACH = 'BEACH',
  MOUNTAIN = 'MOUNTAIN',
  CITY = 'CITY',
  ADVENTURE = 'ADVENTURE',
  CULTURAL = 'CULTURAL'
}