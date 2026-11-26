import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
        import('./restaurant-listing/components/restaurant-listing')
            .then(m => m.RestaurantListing)
    },
    { path: 'restaurant-listing', redirectTo: '', pathMatch: 'full' },
    {
        path: 'food-catalogue/:id',
        loadComponent: () =>
            import('./food-catalogue/components/food-catalogue')
            .then(m => m.FoodCatalogue)
    },
    {
        path: 'order-summary',
        loadComponent: () =>
            import('./order-summary/components/order-summary')
            .then(m => m.OrderSummary)
    }
];
