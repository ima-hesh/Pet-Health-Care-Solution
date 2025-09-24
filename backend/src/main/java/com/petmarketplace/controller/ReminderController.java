package com.petmarketplace.controller;

import com.petmarketplace.dto.ApiResponse;
import com.petmarketplace.entity.Reminder;
import com.petmarketplace.service.ReminderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reminders")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class ReminderController {

    private final ReminderService reminderService;

    // Get all reminders for current user
    @GetMapping
    public ResponseEntity<ApiResponse<List<Reminder>>> getUserReminders(Authentication authentication) {
        try {
            List<Reminder> reminders = reminderService.getUserReminders(authentication.getName());
            return ResponseEntity.ok(ApiResponse.success(reminders));
        } catch (Exception e) {
            log.error("Failed to get user reminders: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Create new reminder
    @PostMapping
    public ResponseEntity<ApiResponse<Reminder>> createReminder(@Valid @RequestBody Reminder reminder,
            Authentication authentication) {
        try {
            Reminder savedReminder = reminderService.createReminder(reminder, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Reminder created successfully", savedReminder));
        } catch (Exception e) {
            log.error("Failed to create reminder: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Update reminder
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Reminder>> updateReminder(@PathVariable Long id,
            @Valid @RequestBody Reminder reminder, Authentication authentication) {
        try {
            Reminder updatedReminder = reminderService.updateReminder(id, reminder, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Reminder updated successfully", updatedReminder));
        } catch (Exception e) {
            log.error("Failed to update reminder: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Delete reminder
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deleteReminder(@PathVariable Long id, Authentication authentication) {
        try {
            reminderService.deleteReminder(id, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Reminder deleted successfully", "Reminder deleted"));
        } catch (Exception e) {
            log.error("Failed to delete reminder: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
