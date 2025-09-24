import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { apiService } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal';
import ConfirmationModal from '../components/ConfirmationModal';
import {
    BellIcon,
    PlusIcon,
    CalendarIcon,
    CheckIcon,
    XMarkIcon,
    ExclamationTriangleIcon,
    ClockIcon,
    TrashIcon,
    PencilIcon
} from '@heroicons/react/24/outline';

const Reminders = () => {
    const { token } = useUser();
    const [reminders, setReminders] = useState([]);
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingReminder, setEditingReminder] = useState(null);
    const [activeFilter, setActiveFilter] = useState('upcoming');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);
    const [confirmation, setConfirmation] = useState(null);
    const [formData, setFormData] = useState({
        petId: '',
        title: '',
        description: '',
        reminderDate: '',
        type: 'vaccination',
        status: 'PENDING',
        notes: '',
        recurring: false,
        recurrenceInterval: 'monthly'
    });

    useEffect(() => {
        fetchData();
    }, [token]);

    const fetchData = async () => {
        try {
            const [remindersData, petsData] = await Promise.all([
                apiService.getUserReminders(),
                apiService.getUserPets()
            ]);
            setReminders(remindersData);
            setPets(petsData);
        } catch (error) {
            toast.error('Failed to fetch reminders');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            let formattedFormData = { ...formData };

            if (editingReminder) {
                // For editing, use the title as provided by user
                // No automatic title generation
            } else {
                // For creating new reminders, generate title automatically from pet and reminder type
                if (formData.petId) {
                    const selectedPet = pets.find(pet => pet.id.toString() === formData.petId);
                    if (selectedPet) {
                        // Generate title based on reminder type
                        const typeTitles = {
                            'vaccination': 'Vaccination',
                            'medication': 'Medication',
                            'grooming': 'Grooming',
                            'vet_visit': 'Vet Visit',
                            'exercise': 'Exercise',
                            'feeding': 'Feeding',
                            'other': 'Care Reminder'
                        };

                        const reminderTypeTitle = typeTitles[formData.type] || 'Care Reminder';
                        formattedFormData.title = `${selectedPet.name} (${selectedPet.breed}) - ${reminderTypeTitle}`;
                    }
                } else {
                    // If no pet selected, use generic title
                    const typeTitles = {
                        'vaccination': 'Vaccination',
                        'medication': 'Medication',
                        'grooming': 'Grooming',
                        'vet_visit': 'Vet Visit',
                        'exercise': 'Exercise',
                        'feeding': 'Feeding',
                        'other': 'Care Reminder'
                    };
                    formattedFormData.title = typeTitles[formData.type] || 'Pet Care Reminder';
                }
            }

            let savedReminder;
            if (editingReminder) {
                savedReminder = await apiService.updateReminder(editingReminder.id, formattedFormData);
                toast.success('Reminder updated successfully');
            } else {
                savedReminder = await apiService.createReminder(formattedFormData);
                toast.success('Reminder created successfully');
            }

            // Automatically sync with Google Calendar for all reminders
            try {
                if (editingReminder) {
                    // For editing, use update method with clear instructions
                    await apiService.updateCalendarEvent(savedReminder);
                    toast.success('Google Calendar updated - please delete the old event');
                } else {
                    // For creating, use create method
                    await apiService.createCalendarEvent(savedReminder);
                    toast.success('Reminder synced to Google Calendar');
                }
            } catch (calendarError) {
                console.warn('Calendar sync failed:', calendarError);
                // Don't show error to user as the main action succeeded
            }

            setShowAddModal(false);
            setEditingReminder(null);
            resetForm();
            fetchData();
        } catch (error) {
            toast.error(error.message || 'Failed to save reminder');
        } finally {
            setIsSubmitting(false);
        }
    };

    const showConfirmation = (action, data) => {
        setConfirmation({ action, data });
    };

    const closeConfirmation = () => {
        setConfirmation(null);
    };

    const handleDelete = async (reminderId) => {
        showConfirmation('delete', { reminderId });
    };

    const confirmDelete = async () => {
        if (!confirmation?.data?.reminderId) return;

        setActionLoading(true);
        try {
            await apiService.deleteReminder(confirmation.data.reminderId);
            toast.success('Reminder deleted successfully');
            fetchData();
        } catch (error) {
            toast.error('Failed to delete reminder');
        } finally {
            setActionLoading(false);
            closeConfirmation();
        }
    };

    const handleStatusUpdate = async (reminderId, newStatus) => {
        setActionLoading(true);
        try {
            // Find the reminder in the current state
            const reminder = reminders.find(r => r.id === reminderId);
            if (!reminder) {
                toast.error('Reminder not found');
                return;
            }

            // Update the status while preserving all other fields
            const updatedReminder = {
                ...reminder,
                status: newStatus
            };

            await apiService.updateReminder(reminderId, updatedReminder);

            // Sync with Google Calendar when status changes
            try {
                await apiService.updateCalendarEvent(updatedReminder);
                toast.success('Google Calendar updated with status change - please delete the old event');
            } catch (calendarError) {
                console.warn('Calendar sync failed for status update:', calendarError);
                // Don't show error to user as the main action succeeded
            }

            const statusMessages = {
                'COMPLETED': 'Reminder marked as completed',
                'CANCELLED': 'Reminder cancelled',
                'PENDING': 'Reminder marked as pending',
                'OVERDUE': 'Reminder marked as overdue'
            };

            toast.success(statusMessages[newStatus] || 'Reminder updated');
            fetchData();
        } catch (error) {
            toast.error('Failed to update reminder');
        } finally {
            setActionLoading(false);
        }
    };

    const handleComplete = async (reminderId) => {
        try {
            await handleStatusUpdate(reminderId, 'COMPLETED');
        } catch (error) {
            toast.error('Failed to mark reminder as completed');
        }
    };


    const addToCalendar = async (reminder) => {
        try {
            const result = await apiService.createCalendarEvent(reminder);
            toast.success('Google Calendar opened with event details');
        } catch (error) {
            toast.error('Failed to add to Google Calendar');
        }
    };

    const resetForm = () => {
        setFormData({
            petId: '',
            title: '',
            description: '',
            reminderDate: '',
            type: 'vaccination',
            status: 'PENDING',
            notes: '',
            recurring: false,
            recurrenceInterval: 'monthly'
        });
    };

    // Helper function to format date for datetime-local input
    // datetime-local input expects format: YYYY-MM-DDTHH:MM
    // This ensures proper display in the edit modal
    const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };

    const openEditModal = (reminder) => {
        setEditingReminder(reminder);

        setFormData({
            petId: '', // Don't show pet dropdown in edit mode
            title: reminder.title || '', // Show the current title for editing
            description: reminder.description || '',
            reminderDate: formatDateForInput(reminder.reminderDate),
            type: reminder.type || 'vaccination',
            status: reminder.status || 'PENDING',
            notes: reminder.notes || '',
            recurring: reminder.recurring || false,
            recurrenceInterval: reminder.recurrenceInterval || 'monthly'
        });
        setShowAddModal(true);
    };

    const getReminderIcon = (type) => {
        switch (type) {
            case 'vaccination':
                return '💉';
            case 'medication':
                return '💊';
            case 'grooming':
                return '✂️';
            case 'vet_visit':
                return '🏥';
            case 'exercise':
                return '🏃';
            case 'feeding':
                return '🍽️';
            default:
                return '🔔';
        }
    };

    const getReminderColor = (type) => {
        switch (type) {
            case 'vaccination':
                return 'bg-blue-100 text-blue-800';
            case 'medication':
                return 'bg-red-100 text-red-800';
            case 'grooming':
                return 'bg-purple-100 text-purple-800';
            case 'vet_visit':
                return 'bg-green-100 text-green-800';
            case 'exercise':
                return 'bg-orange-100 text-orange-800';
            case 'feeding':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (status, reminderDate) => {
        if (status === 'COMPLETED') return 'bg-green-100 text-green-800';
        if (new Date(reminderDate) < new Date()) return 'bg-red-100 text-red-800';
        if (new Date(reminderDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)) {
            return 'bg-yellow-100 text-yellow-800';
        }
        return 'bg-gray-100 text-gray-800';
    };

    const getDaysUntilDue = (reminderDate) => {
        const today = new Date();
        const due = new Date(reminderDate);
        const diffTime = due - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
        if (diffDays === 0) return 'Due today';
        if (diffDays === 1) return 'Due tomorrow';
        return `Due in ${diffDays} days`;
    };

    // Filter functions
    const getFilteredReminders = () => {
        const now = new Date();
        switch (activeFilter) {
            case 'all':
                return reminders.sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate));
            case 'upcoming':
                return reminders.filter(r =>
                    r.status === 'PENDING' && new Date(r.reminderDate) > now
                ).sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate));
            case 'overdue':
                return reminders.filter(r =>
                    r.status === 'PENDING' && new Date(r.reminderDate) < now
                ).sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate));
            case 'completed':
                return reminders.filter(r => r.status === 'COMPLETED')
                    .sort((a, b) => new Date(b.reminderDate) - new Date(a.reminderDate));
            case 'cancelled':
                return reminders.filter(r => r.status === 'CANCELLED')
                    .sort((a, b) => new Date(b.reminderDate) - new Date(a.reminderDate));
            default:
                return reminders;
        }
    };

    const filteredReminders = getFilteredReminders();

    // Keep the original filters for stats
    const upcomingReminders = reminders.filter(r =>
        r.status === 'PENDING' && new Date(r.reminderDate) > new Date()
    ).sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate));

    const overdueReminders = reminders.filter(r =>
        r.status === 'PENDING' && new Date(r.reminderDate) < new Date()
    );

    const completedReminders = reminders.filter(r => r.status === 'COMPLETED');

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Health Reminders</h1>
                    <p className="text-gray-600">Manage your pets' health schedules and reminders</p>
                    <p className="text-sm text-blue-600 mt-1">
                        📅 Reminders are automatically synced to Google Calendar
                    </p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center"
                >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Add Reminder
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <BellIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Reminders</p>
                            <p className="text-2xl font-bold text-gray-900">{reminders.length}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <CheckIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Completed</p>
                            <p className="text-2xl font-bold text-gray-900">{completedReminders.length}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                            <ClockIcon className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Upcoming</p>
                            <p className="text-2xl font-bold text-gray-900">{upcomingReminders.length}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-red-100 rounded-lg">
                            <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Overdue</p>
                            <p className="text-2xl font-bold text-gray-900">{overdueReminders.length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="card">
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    {[
                        { id: 'all', label: 'All', count: reminders.length },
                        { id: 'upcoming', label: 'Upcoming', count: upcomingReminders.length },
                        { id: 'overdue', label: 'Overdue', count: overdueReminders.length },
                        { id: 'completed', label: 'Completed', count: completedReminders.length },
                        { id: 'cancelled', label: 'Cancelled', count: reminders.filter(r => r.status === 'CANCELLED').length }
                    ].map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeFilter === filter.id
                                ? 'bg-white text-primary-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                }`}
                        >
                            {filter.label} ({filter.count})
                        </button>
                    ))}
                </div>
            </div>

            {/* Filtered Reminders */}
            <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    {activeFilter === 'all' && 'All Reminders'}
                    {activeFilter === 'upcoming' && 'Upcoming Reminders'}
                    {activeFilter === 'overdue' && 'Overdue Reminders'}
                    {activeFilter === 'completed' && 'Completed Reminders'}
                    {activeFilter === 'cancelled' && 'Cancelled Reminders'}
                </h2>
                {filteredReminders.length > 0 ? (
                    <div className="space-y-3">
                        {filteredReminders.map((reminder) => (
                            <div key={reminder.id} className={`p-4 rounded-lg border ${reminder.status === 'COMPLETED'
                                ? 'bg-green-50 border-green-200'
                                : reminder.status === 'CANCELLED'
                                    ? 'bg-gray-50 border-gray-200'
                                    : new Date(reminder.reminderDate) < new Date()
                                        ? 'bg-red-50 border-red-200'
                                        : 'bg-gray-50 border-gray-200'
                                }`}>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-3">
                                        <span className="text-2xl">{getReminderIcon(reminder.type)}</span>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900">{reminder.title}</h3>
                                            <p className="text-sm text-gray-600">{reminder.description}</p>
                                            <div className="flex items-center space-x-4 mt-2">
                                                <p className={`text-sm font-medium ${reminder.status === 'COMPLETED'
                                                    ? 'text-green-600'
                                                    : reminder.status === 'CANCELLED'
                                                        ? 'text-gray-500'
                                                        : new Date(reminder.reminderDate) < new Date()
                                                            ? 'text-red-600'
                                                            : 'text-gray-500'
                                                    }`}>
                                                    {getDaysUntilDue(reminder.reminderDate)}
                                                </p>
                                                <span className={`px-2 py-1 text-xs rounded-full ${getReminderColor(reminder.type)}`}>
                                                    {reminder.type}
                                                </span>
                                                <span className={`px-2 py-1 text-xs rounded-full ${reminder.status === 'COMPLETED'
                                                    ? 'bg-green-100 text-green-800'
                                                    : reminder.status === 'CANCELLED'
                                                        ? 'bg-gray-100 text-gray-800'
                                                        : new Date(reminder.reminderDate) < new Date()
                                                            ? 'bg-red-100 text-red-800'
                                                            : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {reminder.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="flex space-x-1">
                                            <button
                                                onClick={() => addToCalendar(reminder)}
                                                className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                                                title="Add to Google Calendar"
                                            >
                                                <CalendarIcon className="h-4 w-4" />
                                            </button>
                                            {reminder.status === 'PENDING' && (
                                                <button
                                                    onClick={() => handleComplete(reminder.id)}
                                                    disabled={actionLoading}
                                                    className="p-1 text-green-600 hover:bg-green-100 rounded disabled:opacity-50"
                                                    title="Mark as completed"
                                                >
                                                    {actionLoading ? (
                                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
                                                    ) : (
                                                        <CheckIcon className="h-4 w-4" />
                                                    )}
                                                </button>
                                            )}
                                            {reminder.status === 'PENDING' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(reminder.id, 'CANCELLED')}
                                                    disabled={actionLoading}
                                                    className="p-1 text-orange-600 hover:bg-orange-100 rounded disabled:opacity-50"
                                                    title="Cancel reminder"
                                                >
                                                    {actionLoading ? (
                                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
                                                    ) : (
                                                        <XMarkIcon className="h-4 w-4" />
                                                    )}
                                                </button>
                                            )}
                                            <button
                                                onClick={() => openEditModal(reminder)}
                                                className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                                title="Edit reminder"
                                            >
                                                <PencilIcon className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(reminder.id)}
                                                className="p-1 text-red-600 hover:bg-red-100 rounded"
                                                title="Delete reminder"
                                            >
                                                <TrashIcon className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <BellIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No reminders found</h3>
                        <p className="text-gray-500 mb-6">
                            {activeFilter === 'all' && 'You don\'t have any reminders yet.'}
                            {activeFilter === 'upcoming' && 'No upcoming reminders.'}
                            {activeFilter === 'overdue' && 'No overdue reminders.'}
                            {activeFilter === 'completed' && 'No completed reminders.'}
                            {activeFilter === 'cancelled' && 'No cancelled reminders.'}
                        </p>
                        {activeFilter !== 'all' && (
                            <button
                                onClick={() => setActiveFilter('all')}
                                className="btn-primary"
                            >
                                View All Reminders
                            </button>
                        )}
                    </div>
                )}
            </div>


            {/* Add/Edit Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => {
                    setShowAddModal(false);
                    setEditingReminder(null);
                    resetForm();
                }}
                title={editingReminder ? 'Edit Reminder' : 'Add New Reminder'}
                size="md"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!editingReminder && (
                        <div>
                            <label className="form-label">Pet *</label>
                            <select
                                value={formData.petId}
                                onChange={(e) => setFormData({ ...formData, petId: e.target.value })}
                                className="input-field"
                                required
                            >
                                <option value="">Select a pet</option>
                                {pets.map((pet) => (
                                    <option key={pet.id} value={pet.id}>
                                        {pet.name} ({pet.breed})
                                    </option>
                                ))}
                            </select>
                            <p className="text-xs text-gray-500 mt-1">
                                Title will be automatically generated as: "Pet Name (Breed) - Reminder Type"
                            </p>
                        </div>
                    )}

                    {editingReminder && (
                        <div>
                            <label className="form-label">Title *</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="input-field"
                                placeholder="Enter reminder title"
                                required
                            />
                        </div>
                    )}

                    <div>
                        <label className="form-label">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input-field"
                            rows="3"
                        />
                    </div>

                    <div>
                        <label className="form-label">Reminder Date & Time *</label>
                        <input
                            type="datetime-local"
                            value={formData.reminderDate}
                            onChange={(e) => setFormData({ ...formData, reminderDate: e.target.value })}
                            className="input-field"
                            required
                        />
                    </div>

                    <div>
                        <label className="form-label">Type</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="input-field"
                        >
                            <option value="vaccination">Vaccination</option>
                            <option value="medication">Medication</option>
                            <option value="grooming">Grooming</option>
                            <option value="vet_visit">Vet Visit</option>
                            <option value="exercise">Exercise</option>
                            <option value="feeding">Feeding</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="form-label">Status</label>
                        <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className="input-field"
                        >
                            <option value="PENDING">Pending</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                            <option value="OVERDUE">Overdue</option>
                        </select>
                    </div>

                    <div>
                        <label className="form-label">Notes</label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="input-field"
                            rows="2"
                        />
                    </div>

                    <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                checked={formData.recurring}
                                onChange={(e) => setFormData({ ...formData, recurring: e.target.checked })}
                                className="mr-2"
                            />
                            <span className="text-sm text-gray-700">Recurring Reminder</span>
                        </label>
                    </div>

                    {formData.recurring && (
                        <div>
                            <label className="form-label">Recurrence Interval</label>
                            <select
                                value={formData.recurrenceInterval}
                                onChange={(e) => setFormData({ ...formData, recurrenceInterval: e.target.value })}
                                className="input-field"
                            >
                                <option value="daily">Daily</option>
                                <option value="weekly">Weekly</option>
                                <option value="monthly">Monthly</option>
                                <option value="yearly">Yearly</option>
                            </select>
                        </div>
                    )}

                    <div className="flex space-x-3 pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary flex-1 disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <div className="flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    {editingReminder ? 'Updating...' : 'Adding...'}
                                </div>
                            ) : (
                                editingReminder ? 'Update Reminder' : 'Add Reminder'
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setShowAddModal(false);
                                setEditingReminder(null);
                                resetForm();
                            }}
                            className="btn-secondary flex-1"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Confirmation Modal */}
            {confirmation && (
                <ConfirmationModal
                    isOpen={!!confirmation}
                    onClose={closeConfirmation}
                    onConfirm={confirmDelete}
                    title="Delete Reminder"
                    message="Are you sure you want to delete this reminder? This action cannot be undone."
                    confirmText="Delete"
                    cancelText="Cancel"
                    type="danger"
                    loading={actionLoading}
                />
            )}
        </div>
    );
};

export default Reminders; 