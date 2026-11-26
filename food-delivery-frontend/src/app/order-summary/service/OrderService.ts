import { Injectable } from '@angular/core';
import { FoodCataloguePage } from '../../shared/models/FoodCataloguePage';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly KEY = 'foody_order';
  private order: FoodCataloguePage | null = null;

  save(order: FoodCataloguePage) {
    this.order = order;
    try {
      sessionStorage.setItem(this.KEY, JSON.stringify(order));
    } catch {
    }
  }

  get(): FoodCataloguePage | null {
    if (this.order) return this.order;
    try {
      const raw = sessionStorage.getItem(this.KEY);
      this.order = raw ? JSON.parse(raw) : null;
    } catch {
      this.order = null;
    }
    return this.order;
  }

  clear() {
    this.order = null;
    try {
      sessionStorage.removeItem(this.KEY);
    } catch {}
  }
}
