package com.nazir20.order_service.service;

import com.nazir20.order_service.dto.OrderDTO;
import com.nazir20.order_service.dto.OrderDTOFromFE;
import com.nazir20.order_service.dto.UserDTO;
import com.nazir20.order_service.entity.Order;
import com.nazir20.order_service.mapper.OrderMapper;
import com.nazir20.order_service.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private SequenceGenerator sequenceGenerator;

    @Autowired
    private RestClient.Builder restClientBuilder;

    public OrderDTO saveOrderInDb(OrderDTOFromFE orderDetails) {
        System.out.println("OrderService.saveOrderInDb");
        Long newOrderID = sequenceGenerator.generateNextOrderId();
        UserDTO userDTO = fetchUserDetailsFromUserId(orderDetails.getUserId());
        Order orderToBeSaved = new Order(newOrderID, orderDetails.getFoodItemsList(), orderDetails.getRestaurant(), userDTO );
        System.out.println("orderToBeSaved = " + orderToBeSaved);
        orderRepository.save(orderToBeSaved);
        return OrderMapper.INSTANCE.mapOrderToOrderDTO(orderToBeSaved);
    }

    private UserDTO fetchUserDetailsFromUserId(Long userId) {
        return restClientBuilder.build()
                .get()
                .uri("http://user-service/api/users/{id}", userId)
                .retrieve()
                .body(UserDTO.class);
    }
}
