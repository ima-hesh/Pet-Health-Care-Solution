package com.petmarketplace.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;   // 👈 add this
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "medical_records")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_id", nullable = false)
    @JsonIgnore                               // 👈 prevents recursion Pet ⇄ MedicalRecord
    private Pet pet;

    @NotNull(message = "Date is required")
    @Column(nullable = false)
    private LocalDateTime date;

    @NotBlank(message = "Condition is required")
    @Column(nullable = false)
    private String condition;

    @Column
    private String diagnosis;

    @Column
    private String treatment;

    @Column
    private String vet;

    @Column
    private String notes;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
