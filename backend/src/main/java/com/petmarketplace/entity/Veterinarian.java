package com.petmarketplace.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "veterinarians")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Veterinarian {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Vet name is required")
    @Column(nullable = false)
    private String name;
    
    @Column
    private String specialization;
    
    @Column
    private String clinic;
    
    @Column
    private String address;
    
    @Column
    private String district;
    
    @Column
    private String city;
    
    @Column
    private String phone;
    
    @Email(message = "Email should be valid")
    @Column
    private String email;
    
    @Column
    private String website;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column
    private String image;
    
    @Column(name = "working_hours")
    private String workingHours;
    
    @Column
    private Double latitude;
    
    @Column
    private Double longitude;
    
    @Column(name = "is_active")
    private boolean active = true;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}

