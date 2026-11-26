import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FoodItemService } from '../service/FoodItemService';
import { FoodItem } from '../../shared/models/FoodItem';
import { FoodCataloguePage } from '../../shared/models/FoodCataloguePage';
import { OrderService } from '../../order-summary/service/OrderService';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-food-catalogue',
  styleUrl: './food-catalogue.css',
  templateUrl: './food-catalogue.html',
})
export class FoodCatalogue implements OnInit {
  restaurantId = 0;
  foodItemResponse: FoodCataloguePage | null = null;
  loading = true;
  errorMessage = '';

  // foodItemId -> ordered quantity
  private cart = new Map<number, number>();

  constructor(
    private route: ActivatedRoute,
    private foodItemService: FoodItemService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private orderService: OrderService
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.restaurantId = Number(params.get('id'));
      this.loadMenu();
    });
  }

  loadMenu() {
    this.loading = true;
    this.errorMessage = '';
    this.cart.clear();

    this.foodItemService.getFoodItemsByRestaurant(this.restaurantId).subscribe({
      next: data => {
        this.foodItemResponse = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'We could not load this menu. Please try again.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  getQty(food: FoodItem): number {
    return this.cart.get(food.id) ?? 0;
  }

  increment(food: FoodItem) {
    const qty = this.getQty(food);
    if (qty < food.quantity) {
      this.cart.set(food.id, qty + 1);
    }
  }

  decrement(food: FoodItem) {
    const qty = this.getQty(food);
    if (qty <= 1) {
      this.cart.delete(food.id);
    } else {
      this.cart.set(food.id, qty - 1);
    }
  }

  // Items in the cart, with quantity = ordered count
  get cartItems(): FoodItem[] {
    if (!this.foodItemResponse) return [];
    return this.foodItemResponse.foodItemsList
      .filter(f => this.getQty(f) > 0)
      .map(f => ({ ...f, quantity: this.getQty(f) }));
  }

  get totalItems(): number {
    return this.cartItems.reduce((sum, i) => sum + i.quantity, 0);
  }

  get totalPrice(): number {
    return this.cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  onCheckOut() {
    if (!this.foodItemResponse || this.totalItems === 0) return;

    const foodItemsList = this.cartItems.map(item => {
      const { veg, ...rest } = item as any;
      return { ...rest, isVeg: veg ?? rest.isVeg ?? false };
    });

    this.orderService.save({
      foodItemsList,
      restaurant: this.foodItemResponse.restaurant
    });

    this.router.navigate(['/order-summary']);
  }
}
