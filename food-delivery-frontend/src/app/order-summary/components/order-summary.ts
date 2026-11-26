import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderSummaryService } from '../service/OrderSummaryService';
import { Order } from '../../shared/models/Order';
import { OrderService } from '../service/OrderService';

@Component({
  imports: [],
  selector: 'app-order-summary',
  styleUrl: './order-summary.css',
  templateUrl: './order-summary.html',
})

export class OrderSummary {

  orderSummary?: Order;
  total = 0;
  showDialog = false;
  saving = false;

  constructor(
    private orderService: OrderService,
    private orderSummaryService: OrderSummaryService,
    private router: Router
  ) { }

  ngOnInit() {
    const stored = this.orderService.get();
    

    if (!stored || stored.foodItemsList.length === 0) {
      this.router.navigate(['/']);
      return;
    }

    this.orderSummary = { ...stored, userId: 1 } as Order;

    this.total = this.orderSummary.foodItemsList.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );
  }

  saveOrder() {
    if (!this.orderSummary || this.saving) return;

    this.saving = true;

    this.orderSummaryService.saveOrder(this.orderSummary).subscribe({
      next: () => {
        this.saving = false;
        this.orderService.clear();
        this.showDialog = true;
      },
      error: err => {
        this.saving = false;
        console.error('Failed to save data:', err);
      }
    });
  }

  closeDialog() {
    this.showDialog = false;
    this.router.navigate(['/']);
  }
}
