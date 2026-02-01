export interface WishlistItem {
  id: number;
  destinationId: number;
  destinationName: string;
  country: string;
  city: string;
  imageUrl: string;
  addedAt: string;
}

export interface WishlistCheckResponse {
  inWishlist: boolean;
}