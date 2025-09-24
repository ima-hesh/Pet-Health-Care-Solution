package com.petmarketplace.service.impl;

import com.petmarketplace.entity.Reminder;
import com.petmarketplace.entity.User;
import com.petmarketplace.repository.ReminderRepository;
import com.petmarketplace.repository.UserRepository;
import com.petmarketplace.service.ReminderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ReminderServiceImpl implements ReminderService {

    private final ReminderRepository reminderRepository;
    private final UserRepository userRepository;

    @Override
    public List<Reminder> getUserReminders(String userEmail) {
        log.info("Getting reminders for user: {}", userEmail);
        return reminderRepository.findByUserEmail(userEmail);
    }

    @Override
    public Reminder createReminder(Reminder reminder, String userEmail) {
        log.info("Creating reminder for user: {}", userEmail);
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        reminder.setUser(user);
        reminder.setStatus(Reminder.ReminderStatus.PENDING);
        return reminderRepository.save(reminder);
    }

    @Override
    public Reminder updateReminder(Long id, Reminder reminderDetails, String userEmail) {
        log.info("Updating reminder with id: {} for user: {}", id, userEmail);
        Reminder existingReminder = reminderRepository.findByIdAndUserEmail(id, userEmail);
        if (existingReminder == null) {
            throw new RuntimeException("Reminder not found or access denied");
        }

        existingReminder.setTitle(reminderDetails.getTitle());
        existingReminder.setDescription(reminderDetails.getDescription());
        existingReminder.setReminderDate(reminderDetails.getReminderDate());
        existingReminder.setType(reminderDetails.getType());
        existingReminder.setStatus(reminderDetails.getStatus());
        existingReminder.setNotes(reminderDetails.getNotes());
        existingReminder.setRecurring(reminderDetails.isRecurring());
        existingReminder.setRecurrenceInterval(reminderDetails.getRecurrenceInterval());

        return reminderRepository.save(existingReminder);
    }

    @Override
    public void deleteReminder(Long id, String userEmail) {
        log.info("Deleting reminder with id: {} for user: {}", id, userEmail);
        Reminder reminder = reminderRepository.findByIdAndUserEmail(id, userEmail);
        if (reminder == null) {
            throw new RuntimeException("Reminder not found or access denied");
        }
        reminderRepository.delete(reminder);
    }
}
