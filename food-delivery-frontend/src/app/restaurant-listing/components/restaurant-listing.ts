import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Restaurant } from '../../shared/models/restaurant';
import { RestaurantService } from '../service/restaurant.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-restaurant-listing',
  styleUrl: './restaurant-listing.css',
  templateUrl: './restaurant-listing.html',
})
export class RestaurantListing implements OnInit{

  restaurantList: Restaurant[] = [];

  constructor(
    private router: Router,
    private restaurantService: RestaurantService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.getAllRestaurants();
  }


cities: { name: string; count: number }[] = [];

getAllRestaurants() {
  this.restaurantService.getAllRestaurants().subscribe({
    next: data => {
      this.restaurantList = data;
      this.cities = this.buildCities(data);
      this.cdr.markForCheck();
    },
    error: err => console.error('Failed to load restaurants', err)
  });
}

private buildCities(restaurants: Restaurant[]) {
  const counts = new Map<string, number>();
  for (const r of restaurants) {
    counts.set(r.city, (counts.get(r.city) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

  onButtonClick(id: number) {
    this.router.navigate(['/food-catalogue', id]);
  }

  themes = [
  { keywords: ['pizza'],                      icon: '🍕', cuisine: 'Pizza',     gradient: 'linear-gradient(135deg, #ff9a76, #ff6b35)' },
  { keywords: ['burger'],                     icon: '🍔', cuisine: 'Burgers',   gradient: 'linear-gradient(135deg, #ffd166, #f4a100)' },
  { keywords: ['chicken'],                    icon: '🍗', cuisine: 'Chicken',   gradient: 'linear-gradient(135deg, #ff8a5c, #d9480f)' },
  { keywords: ['sandwich'],                   icon: '🥪', cuisine: 'Sandwiches',gradient: 'linear-gradient(135deg, #ffe08a, #e0a800)' },
  { keywords: ['döner', 'doner', 'kebab'],    icon: '🥙', cuisine: 'Döner',     gradient: 'linear-gradient(135deg, #ffa94d, #e67700)' },
  { keywords: ['sushi'],                      icon: '🍣', cuisine: 'Sushi',     gradient: 'linear-gradient(135deg, #ff8fa3, #e5446d)' },
  { keywords: ['salad', 'healthy', 'bowl'],   icon: '🥗', cuisine: 'Healthy',   gradient: 'linear-gradient(135deg, #7ed957, #2f9e44)' },
  { keywords: ['noodle'],                     icon: '🍜', cuisine: 'Noodles',   gradient: 'linear-gradient(135deg, #ffb36b, #e8590c)' },
  { keywords: ['mexican', 'taco'],            icon: '🌮', cuisine: 'Mexican',   gradient: 'linear-gradient(135deg, #b197fc, #7048e8)' },
  { keywords: ['cake', 'dessert', 'sweet'],   icon: '🍰', cuisine: 'Dessert',   gradient: 'linear-gradient(135deg, #f8a5c2, #d6336c)' },
  { keywords: ['coffee', 'cafe', 'café'],     icon: '☕', cuisine: 'Cafe',      gradient: 'linear-gradient(135deg, #c8a27a, #8d5a2b)' },
];

private defaultTheme = {
  icon: '🍽️',
  cuisine: 'Restaurant',
  gradient: 'linear-gradient(135deg, #adb5bd, #495057)'
};

getTheme(restaurant: Restaurant) {
  const text = `${restaurant.description} ${restaurant.name}`.toLowerCase();
  return this.themes.find(t => t.keywords.some(k => text.includes(k))) ?? this.defaultTheme;
}
}
