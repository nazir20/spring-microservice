package com.nazir20.restaurant_service.mapper;

import com.nazir20.restaurant_service.dto.RestaurantDTO;
import com.nazir20.restaurant_service.entity.Restaurant;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper
public interface RestaurantMapper {

    RestaurantMapper INSTANCE = Mappers.getMapper(RestaurantMapper.class);
    RestaurantDTO mapRestaurantToRestaurantDTO(Restaurant restaurant);
    Restaurant mapRestaurantDTOToRestaurant(RestaurantDTO restaurantDTO);
}
