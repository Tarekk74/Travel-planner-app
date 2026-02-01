import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { WishlistItem, WishlistCheckResponse } from '../models/wishlist.model';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private apiUrl = `${environment.apiUrl}/wishlist`;

  constructor(private http: HttpClient) {}

  getWishlist(): Observable<WishlistItem[]> {
    return this.http.get<WishlistItem[]>(this.apiUrl);
  }

  checkWishlist(destinationId: number): Observable<WishlistCheckResponse> {
    return this.http.get<WishlistCheckResponse>(`${this.apiUrl}/check/${destinationId}`);
  }

  addToWishlist(destinationId: number): Observable<WishlistItem> {
    return this.http.post<WishlistItem>(`${this.apiUrl}/${destinationId}`, {});
  }

  removeFromWishlist(destinationId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${destinationId}`);
  }
}