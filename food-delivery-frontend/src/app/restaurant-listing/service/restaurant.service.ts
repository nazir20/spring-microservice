import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_URL_RS } from '../../constants/url';
import { Restaurant } from '../../shared/models/restaurant';

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private http = inject(HttpClient);
  private apiUrl = `${API_URL_RS}/api/restaurants`;

  getAllRestaurants(): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: unknown) {
    console.error('An error occurred:', error);
    return throwError(() => error);
  }
}