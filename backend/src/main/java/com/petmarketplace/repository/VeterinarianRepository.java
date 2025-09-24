package com.petmarketplace.repository;

import com.petmarketplace.entity.Veterinarian;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VeterinarianRepository extends JpaRepository<Veterinarian, Long> {
    
    List<Veterinarian> findByActiveTrue();
    
    List<Veterinarian> findByDistrictAndActiveTrue(String district);
    
    @Query("SELECT DISTINCT v.district FROM Veterinarian v WHERE v.active = true AND v.district IS NOT NULL")
    List<String> findDistinctDistricts();
    
    @Query("SELECT v FROM Veterinarian v WHERE v.active = true AND " +
           "SQRT(POWER(v.latitude - :latitude, 2) + POWER(v.longitude - :longitude, 2)) <= :radius")
    List<Veterinarian> findByLocationAndRadius(@Param("latitude") Double latitude, 
                                             @Param("longitude") Double longitude, 
                                             @Param("radius") Double radius);
}

