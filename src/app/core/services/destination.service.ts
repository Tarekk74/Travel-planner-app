import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Destination, DestinationRequest, DestinationCategory } from '../models/destination.model';

export interface DestinationSuggestion {
  country: string;
  capital: string | null;
  region: string;
  population: number;
  currency: string | null;
  profileImageUrl: string;
}

@Injectable({ providedIn: 'root' })
export class DestinationService {
  private apiUrl = `${environment.apiUrl}/destinations`;
  private adminApiUrl = `${environment.apiUrl}/admin/destinations`;

  constructor(private http: HttpClient) {}

  // ================= PUBLIC =================

  getAllDestinations(): Observable<Destination[]> {
    return this.http.get<Destination[]>(this.apiUrl);
  }

  getDestinationById(id: number): Observable<Destination> {
    return this.http.get<Destination>(`${this.apiUrl}/${id}`);
  }

  getDestinationsByCountry(country: string): Observable<Destination[]> {
    return this.http.get<Destination[]>(`${this.apiUrl}/country/${country}`);
  }

  searchDestinations(keyword: string, page: number = 0, size: number = 10): Observable<Destination[]> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<Destination[]>(`${this.apiUrl}/search`, { params });
  }

  getDestinationsByCategory(category: DestinationCategory): Observable<Destination[]> {
    return this.http.get<Destination[]>(`${this.apiUrl}/category/${category}`);
  }

  getTopRatedDestinations(limit: number = 10): Observable<Destination[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<Destination[]>(`${this.apiUrl}/top-rated`, { params });
  }

  // ================= ADMIN =================

  createDestination(request: DestinationRequest): Observable<Destination> {
    return this.http.post<Destination>(this.adminApiUrl, request);
  }

  updateDestination(id: number, request: DestinationRequest): Observable<Destination> {
    return this.http.put<Destination>(`${this.adminApiUrl}/${id}`, request);
  }

  deleteDestination(id: number): Observable<void> {
    return this.http.delete<void>(`${this.adminApiUrl}/${id}`);
  }

  /**
   * Fetches destination suggestions from REST Countries API via backend
   * Endpoint: GET /api/admin/destinations/suggestions
   */
  getSuggestions(): Observable<DestinationSuggestion[]> {
    return this.http.get<DestinationSuggestion[]>(`${this.adminApiUrl}/suggestions`);
  }
}