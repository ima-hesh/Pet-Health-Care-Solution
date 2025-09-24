package com.petmarketplace.service;

import com.petmarketplace.entity.Reminder;

import java.util.List;

public interface ReminderService {

    List<Reminder> getUserReminders(String userEmail);

    Reminder createReminder(Reminder reminder, String userEmail);

    Reminder updateReminder(Long id, Reminder reminder, String userEmail);

    void deleteReminder(Long id, String userEmail);
}
