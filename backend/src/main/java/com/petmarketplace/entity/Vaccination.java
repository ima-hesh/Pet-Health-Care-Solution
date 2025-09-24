package com.petmarketplace.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;           // 👈 add this
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "vaccinations")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Vaccination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_id", nullable = false)
    @JsonIgnore                                           // 👈 add this
    private Pet pet;

    @NotBlank(message = "Vaccination name is required")
    @Column(nullable = false)
    private String name;

    @NotNull(message = "Vaccination date is required")
    @Column(nullable = false)
    private LocalDateTime date;

    @Column(name = "next_due")
    private LocalDateTime nextDue;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VaccinationStatus status;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public enum VaccinationStatus {
        COMPLETED, UPCOMING, OVERDUE
    }
}
