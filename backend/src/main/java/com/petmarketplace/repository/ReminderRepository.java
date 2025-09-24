package com.petmarketplace.repository;

import com.petmarketplace.entity.Reminder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ReminderRepository extends JpaRepository<Reminder, Long> {

        List<Reminder> findByUserId(Long userId);

        @Query("SELECT r FROM Reminder r WHERE r.user.email = :userEmail")
        List<Reminder> findByUserEmail(@Param("userEmail") String userEmail);

        @Query("SELECT r FROM Reminder r WHERE r.user.email = :userEmail AND r.reminderDate >= :now ORDER BY r.reminderDate ASC")
        List<Reminder> findUpcomingRemindersByUserEmail(@Param("userEmail") String userEmail,
                        @Param("now") LocalDateTime now);

        boolean existsByIdAndUserId(Long id, Long userId);

        @Query("SELECT r FROM Reminder r WHERE r.id = :id AND r.user.email = :userEmail")
        Reminder findByIdAndUserEmail(@Param("id") Long id, @Param("userEmail") String userEmail);
}
