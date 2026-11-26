import { FoodItem } from "./FoodItem";
import { Restaurant } from "./restaurant";

export interface Order{

    foodItemsList: FoodItem[];
    userId: number;
    restaurant: Restaurant;
}
