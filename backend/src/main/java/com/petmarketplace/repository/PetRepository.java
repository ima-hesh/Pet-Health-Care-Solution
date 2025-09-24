package com.petmarketplace.repository;

import com.petmarketplace.entity.Pet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PetRepository extends JpaRepository<Pet, Long> {
    
    List<Pet> findByUserId(Long userId);
    
    @Query("SELECT p FROM Pet p WHERE p.user.email = :userEmail")
    List<Pet> findByUserEmail(@Param("userEmail") String userEmail);
    
    boolean existsByIdAndUserId(Long id, Long userId);
    
    @Query("SELECT p FROM Pet p WHERE p.id = :id AND p.user.email = :userEmail")
    Pet findByIdAndUserEmail(@Param("id") Long id, @Param("userEmail") String userEmail);
}

