package com.nazir20.food_service.service;

import com.nazir20.food_service.dto.FoodCataloguePage;
import com.nazir20.food_service.dto.FoodItemDTO;
import com.nazir20.food_service.dto.Restaurant;
import com.nazir20.food_service.entity.FoodItem;
import com.nazir20.food_service.mapper.FoodItemMapper;
import com.nazir20.food_service.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
public class FoodCatalogueService {

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private RestClient.Builder restClientBuilder;

    public FoodItemDTO addFoodItem(FoodItemDTO foodItemDTO) {
        FoodItem foodItemSavedInDB = foodItemRepository.save(FoodItemMapper.INSTANCE.mapFoodItemDTOToFoodItem(foodItemDTO));
        return FoodItemMapper.INSTANCE.mapFoodItemToFoodItemDto(foodItemSavedInDB);
    }

    public FoodCataloguePage fetchFoodCataloguePageDetails(Long restaurantId) {
        List<FoodItem> foodItemList =  fetchFoodItemList(restaurantId);
        Restaurant restaurant = fetchRestaurantDetailsFromRestaurantMS(restaurantId);
        return createFoodCataloguePage(foodItemList, restaurant);
    }

    private List<FoodItem> fetchFoodItemList(Long restaurantId) {
        return foodItemRepository.findByRestaurantId(restaurantId);
    }

    private Restaurant fetchRestaurantDetailsFromRestaurantMS(Long restaurantId) {
        return restClientBuilder.build()
                .get()
                .uri("http://restaurant-service/api/restaurants/{id}", restaurantId)
                .retrieve()
                .body(Restaurant.class);
    }

    private FoodCataloguePage createFoodCataloguePage(List<FoodItem> foodItemList, Restaurant restaurant) {
        FoodCataloguePage foodCataloguePage = new FoodCataloguePage();
        foodCataloguePage.setFoodItemsList(foodItemList);
        foodCataloguePage.setRestaurant(restaurant);
        return foodCataloguePage;
    }
}
