package com.petmarketplace.service.impl;

import com.petmarketplace.entity.Order;
import com.petmarketplace.entity.OrderItem;
import com.petmarketplace.entity.User;
import com.petmarketplace.repository.OrderRepository;
import com.petmarketplace.repository.UserRepository;
import com.petmarketplace.service.OrderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    @Override
    public List<Order> getUserOrders(String userEmail) {
        log.info("Getting orders for user: {}", userEmail);
        return orderRepository.findByUserEmail(userEmail);
    }

    @Override
    public List<Order> getAllOrders() {
        log.info("Getting all orders for admin");
        return orderRepository.findAll();
    }

    @Override
    public Order getOrderById(Long id, String userEmail) {
        log.info("Getting order with id: {} for user: {}", id, userEmail);
        Order order = orderRepository.findByIdAndUserEmail(id, userEmail);
        if (order == null) {
            throw new RuntimeException("Order not found or access denied");
        }
        return order;
    }

    @Override
    public Order createOrder(Order order, String userEmail) {
        log.info("Creating order for user: {}", userEmail);

        // Attach current user
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        order.setUser(user);

        // Defaults
        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDateTime.now());
        }
        if (order.getStatus() == null) {
            order.setStatus(Order.OrderStatus.PENDING);
        }

        // Compute per-item totals and set back-reference
        if (order.getOrderItems() != null) {
            for (OrderItem item : order.getOrderItems()) {
                item.setOrder(order); // important for FK

                // Validate required fields for calculation
                if (item.getUnitPrice() == null) {
                    throw new RuntimeException("Order item unitPrice is required");
                }
                if (item.getQuantity() == null) {
                    throw new RuntimeException("Order item quantity is required");
                }

                // Calculate totalPrice if missing
                if (item.getTotalPrice() == null) {
                    BigDecimal lineTotal = item.getUnitPrice()
                            .multiply(BigDecimal.valueOf(item.getQuantity()));
                    item.setTotalPrice(lineTotal);
                }
            }
        }

        // Compute order total if missing
        if (order.getTotalAmount() == null) {
            BigDecimal sum = order.getOrderItems() == null ? BigDecimal.ZERO
                    : order.getOrderItems().stream()
                    .map(OrderItem::getTotalPrice)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            order.setTotalAmount(sum);
        }

        return orderRepository.save(order);
    }

    @Override
    public void cancelOrder(Long id, String userEmail) {
        log.info("Cancelling order with id: {} for user: {}", id, userEmail);
        Order order = getOrderById(id, userEmail);
        order.setStatus(Order.OrderStatus.CANCELLED);
        orderRepository.save(order);
    }

    @Override
    public Order updateOrderStatus(Long id, String status) {
        log.info("Updating order status for id: {} to: {}", id, status);
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        try {
            Order.OrderStatus newStatus = Order.OrderStatus.valueOf(status.toUpperCase());
            order.setStatus(newStatus);
            return orderRepository.save(order);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid order status: " + status);
        }
    }
}
