package com.petmarketplace.repository;

import com.petmarketplace.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    List<Order> findByUserId(Long userId);
    
    @Query("SELECT o FROM Order o WHERE o.user.email = :userEmail")
    List<Order> findByUserEmail(@Param("userEmail") String userEmail);
    
    @Query("SELECT o FROM Order o WHERE o.id = :id AND o.user.email = :userEmail")
    Order findByIdAndUserEmail(@Param("id") Long id, @Param("userEmail") String userEmail);
    
    boolean existsByIdAndUserId(Long id, Long userId);
}

