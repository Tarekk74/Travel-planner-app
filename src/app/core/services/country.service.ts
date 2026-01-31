import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CountryInfo } from '../models/country.model';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private apiUrl = `${environment.apiUrl}/countries`;

  constructor(private http: HttpClient) {}

  getCountryByName(name: string): Observable<CountryInfo> {
    return this.http.get<CountryInfo>(`${this.apiUrl}/name/${name}`);
  }

  getCountryByCode(code: string): Observable<CountryInfo> {
    return this.http.get<CountryInfo>(`${this.apiUrl}/code/${code}`);
  }

  getCountriesByRegion(region: string): Observable<CountryInfo[]> {
    return this.http.get<CountryInfo[]>(`${this.apiUrl}/region/${region}`);
  }
  getCountryInfo(countryName: string) {
  return this.http.get<any>(`https://restcountries.com/v3.1/name/${countryName}`);
  }

}