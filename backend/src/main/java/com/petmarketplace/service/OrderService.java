package com.petmarketplace.service;

import com.petmarketplace.entity.Order;

import java.util.List;

public interface OrderService {
    
    List<Order> getUserOrders(String userEmail);
    
    List<Order> getAllOrders();
    
    Order getOrderById(Long id, String userEmail);
    
    Order createOrder(Order order, String userEmail);
    
    void cancelOrder(Long id, String userEmail);
    
    Order updateOrderStatus(Long id, String status);
}

