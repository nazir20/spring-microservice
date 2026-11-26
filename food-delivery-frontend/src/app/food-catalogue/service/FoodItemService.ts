import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_URL_FS } from '../../constants/url';
import { FoodCataloguePage } from '../../shared/models/FoodCataloguePage';

@Injectable({ providedIn: 'root' })
export class FoodItemService {
  private http = inject(HttpClient);
  private apiUrl = `${API_URL_FS}/api/food-catalogues/fetchRestaurantAndFoodItemsById/`;

  getFoodItemsByRestaurant(id: number): Observable<FoodCataloguePage> {
    return this.http.get<FoodCataloguePage>(`${this.apiUrl}${id}`).pipe(
      catchError(error => {
        console.error('An error occurred:', error);
        return throwError(() => error);
      })
    );
  }
}
