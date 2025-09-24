package com.petmarketplace.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;

@Entity
@Table(name = "reminders")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Reminder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore // ← hides Hibernate proxy from JSON
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_id")
    @JsonIgnore // ← recommended too
    private Pet pet;

    @NotBlank(message = "Reminder title is required")
    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @NotNull(message = "Reminder date is required")
    @Column(nullable = false)
    // @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss") // optional
    private LocalDateTime reminderDate;

    @Column
    private String type; // vaccination, grooming, vet visit, etc.

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private ReminderStatus status = ReminderStatus.PENDING; // ← default to avoid null

    @Column
    private String notes;

    @Column(name = "is_recurring")
    private boolean recurring = false;

    @Column(name = "recurrence_interval")
    private String recurrenceInterval; // daily, weekly, monthly, yearly

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        if (status == null)
            status = ReminderStatus.PENDING; // safety net
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        if (status == null)
            status = ReminderStatus.PENDING; // safety net
        updatedAt = LocalDateTime.now();
    }

    public enum ReminderStatus {
        PENDING, COMPLETED, CANCELLED, OVERDUE
    }
}
