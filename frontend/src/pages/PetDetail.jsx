import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { apiService } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal';
import {
    CalendarIcon,
    HeartIcon,
    ShieldCheckIcon,
    PencilIcon,
    TrashIcon,
    PlusIcon,
    ArrowLeftIcon,
    ClockIcon,
    MapPinIcon,
    PhoneIcon
} from '@heroicons/react/24/outline';

const PetDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, token } = useUser();
    const [pet, setPet] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [showEditModal, setShowEditModal] = useState(false);
    const [showAddRecordModal, setShowAddRecordModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    useEffect(() => {
        loadPetDetails();
    }, [id]);

    const loadPetDetails = async () => {
        try {
            setLoading(true);
            const petData = await apiService.getPetById(id);
            setPet(petData);
        } catch (error) {
            toast.error('Failed to load pet details');
            console.error('Error loading pet details:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEditPet = async (updatedPet) => {
        try {
            await apiService.updatePet(id, updatedPet);
            setPet(updatedPet);
            setShowEditModal(false);
            toast.success('Pet updated successfully');
        } catch (error) {
            toast.error('Failed to update pet');
        }
    };

    const handleDeletePet = async () => {
        try {
            await apiService.deletePet(id);
            toast.success('Pet deleted successfully');
            navigate('/pets');
        } catch (error) {
            toast.error('Failed to delete pet');
        }
    };

    const handleAddHealthRecord = async (record) => {
        try {
            const updatedPet = await apiService.addHealthRecord(id, record);
            setPet(updatedPet);
            setShowAddRecordModal(false);
            toast.success('Health record added successfully');
        } catch (error) {
            toast.error('Failed to add health record');
        }
    };

    const getPetTypeIcon = (type) => {
        const icons = {
            dog: '🐕',
            cat: '🐱',
            bird: '🐦',
            fish: '🐠',
            other: '🐾'
        };
        return icons[type?.toLowerCase()] || '🐾';
    };

    const getNextVaccination = () => {
        if (!pet?.vaccinations) return null;
        const now = new Date();
        const upcoming = pet.vaccinations
            .filter(v => new Date(v.nextDueDate) > now)
            .sort((a, b) => new Date(a.nextDueDate) - new Date(b.nextDueDate));
        return upcoming[0];
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    if (!pet) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Pet Not Found</h2>
                    <p className="text-gray-600 mb-6">The pet you're looking for doesn't exist or has been removed.</p>
                    <button
                        onClick={() => navigate('/app/pets')}
                        className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                    >
                        Back to Pets
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => navigate('/app/pets')}
                                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
                            </button>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">{pet.name}</h1>
                                <p className="text-gray-600">{pet.breed} • {pet.type}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={() => setShowEditModal(true)}
                                className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                            >
                                <PencilIcon className="h-4 w-4" />
                                <span>Edit</span>
                            </button>
                            <button
                                onClick={() => setShowDeleteModal(true)}
                                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                            >
                                <TrashIcon className="h-4 w-4" />
                                <span>Delete</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Quick Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 rounded-lg">
                                        <CalendarIcon className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Age</p>
                                        <p className="text-2xl font-bold text-gray-900">{pet.age} years</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-green-100 rounded-lg">
                                        <HeartIcon className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Weight</p>
                                        <p className="text-2xl font-bold text-gray-900">{pet.weight} kg</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-purple-100 rounded-lg">
                                        <ShieldCheckIcon className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Type</p>
                                        <p className="text-2xl font-bold text-gray-900 capitalize">{pet.type}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="bg-white rounded-xl shadow-sm">
                            <div className="border-b border-gray-200">
                                <nav className="flex space-x-8 px-6">
                                    {[
                                        { id: 'overview', label: 'Overview' },
                                        { id: 'health', label: 'Health Records' },
                                        { id: 'vaccinations', label: 'Vaccinations' },

                                    ].map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                                                ? 'border-primary-500 text-primary-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                                }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </nav>
                            </div>

                            <div className="p-6">
                                {/* Overview Tab */}
                                {activeTab === 'overview' && (
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Type</p>
                                                    <p className="text-gray-900 capitalize">{pet.type}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Breed</p>
                                                    <p className="text-gray-900">{pet.breed || 'Not specified'}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Age</p>
                                                    <p className="text-gray-900">{pet.age} years</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Color</p>
                                                    <p className="text-gray-900">{pet.color || 'Not specified'}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Weight</p>
                                                    <p className="text-gray-900">{pet.weight} kg</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-600">Microchip ID</p>
                                                    <p className="text-gray-900">{pet.microchipId || 'Not registered'}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {pet.notes && (
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
                                                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{pet.notes}</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Health Records Tab */}
                                {activeTab === 'health' && (
                                    <div>
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="text-lg font-semibold text-gray-900">Health Records</h3>
                                            <button
                                                onClick={() => setShowAddRecordModal(true)}
                                                className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                                            >
                                                <PlusIcon className="h-4 w-4" />
                                                <span>Add Record</span>
                                            </button>
                                        </div>

                                        {pet.healthRecords && pet.healthRecords.length > 0 ? (
                                            <div className="space-y-4">
                                                {pet.healthRecords.map((record, index) => (
                                                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h4 className="font-medium text-gray-900">{record.type}</h4>
                                                            <span className="text-sm text-gray-500">
                                                                {new Date(record.date).toLocaleDateString()}
                                                            </span>
                                                        </div>
                                                        <p className="text-gray-700 mb-2">{record.description}</p>
                                                        {record.veterinarian && (
                                                            <p className="text-sm text-gray-600">
                                                                Vet: {record.veterinarian}
                                                            </p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8">
                                                <p className="text-gray-500">No health records found.</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Vaccinations Tab */}
                                {activeTab === 'vaccinations' && (
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-6">Vaccination History</h3>

                                        {pet.vaccinations && pet.vaccinations.length > 0 ? (
                                            <div className="space-y-4">
                                                {pet.vaccinations.map((vaccination, index) => (
                                                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h4 className="font-medium text-gray-900">{vaccination.name}</h4>
                                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${new Date(vaccination.nextDueDate) < new Date()
                                                                ? 'bg-red-100 text-red-800'
                                                                : 'bg-green-100 text-green-800'
                                                                }`}>
                                                                {new Date(vaccination.nextDueDate) < new Date() ? 'Overdue' : 'Up to date'}
                                                            </span>
                                                        </div>
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                            <div>
                                                                <p className="text-gray-600">Last Given</p>
                                                                <p className="text-gray-900">{new Date(vaccination.lastGiven).toLocaleDateString()}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-gray-600">Next Due</p>
                                                                <p className="text-gray-900">{new Date(vaccination.nextDueDate).toLocaleDateString()}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8">
                                                <p className="text-gray-500">No vaccination records found.</p>
                                            </div>
                                        )}
                                    </div>
                                )}


                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Pet Photo */}
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <div className="aspect-square bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                                {pet.avatar ? (
                                    <img
                                        src={pet.avatar}
                                        alt={pet.name}
                                        className="w-full h-full object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="text-gray-400 text-center">
                                        <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 rounded-full flex items-center justify-center">
                                            <span className="text-2xl">{getPetTypeIcon(pet.type)}</span>
                                        </div>
                                        <p className="text-sm">No photo available</p>
                                    </div>
                                )}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 text-center">{pet.name}</h3>
                        </div>

                        {/* Next Vaccination Alert */}
                        {getNextVaccination() && (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                                <div className="flex items-center space-x-3 mb-3">
                                    <ShieldCheckIcon className="h-6 w-6 text-yellow-600" />
                                    <h4 className="font-medium text-yellow-900">Next Vaccination</h4>
                                </div>
                                <p className="text-sm text-yellow-800 mb-2">
                                    {getNextVaccination().name} due on{' '}
                                    {new Date(getNextVaccination().nextDueDate).toLocaleDateString()}
                                </p>
                                <button className="w-full bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors text-sm">
                                    Schedule Appointment
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* Edit Pet Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                title="Edit Pet"
            >
                <EditPetForm
                    pet={pet}
                    onSave={handleEditPet}
                    onClose={() => setShowEditModal(false)}
                />
            </Modal>

            {/* Add Health Record Modal */}
            <Modal
                isOpen={showAddRecordModal}
                onClose={() => setShowAddRecordModal(false)}
                title="Add Health Record"
            >
                <AddHealthRecordForm
                    onSave={handleAddHealthRecord}
                    onClose={() => setShowAddRecordModal(false)}
                />
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Delete Pet"
            >
                <div className="space-y-4">
                    <p className="text-gray-600">
                        Are you sure you want to delete <span className="font-semibold text-gray-900">{pet?.name}</span>?
                        This action cannot be undone.
                    </p>
                    <div className="flex space-x-3 pt-4">
                        <button
                            onClick={() => setShowDeleteModal(false)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDeletePet}
                            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

// Edit Pet Form Component
const EditPetForm = ({ pet, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: pet.name,
        type: pet.type,
        breed: pet.breed || '',
        age: pet.age,
        weight: pet.weight,
        color: pet.color || '',
        microchipId: pet.microchipId || ''
    });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(pet.avatar || null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onload = (e) => {
                setAvatarPreview(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // If there's a new avatar file, upload it first
            if (avatarFile) {
                const formDataToUpload = new FormData();
                formDataToUpload.append('file', avatarFile);
                const avatarUrl = await apiService.uploadPetAvatar(pet.id, formDataToUpload);
                formData.avatar = avatarUrl;
            }
            onSave(formData);
        } catch (error) {
            console.error('Error uploading avatar:', error);
            // Still save the pet data even if avatar upload fails
            onSave(formData);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="bird">Bird</option>
                        <option value="fish">Fish</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Breed</label>
                    <input
                        type="text"
                        value={formData.breed}
                        onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Age (years)</label>
                    <input
                        type="number"
                        min="0"
                        max="30"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                    <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
            </div>

            {/* Avatar Upload */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pet Avatar</label>
                <div className="space-y-3">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    {avatarPreview && (
                        <div className="mt-2">
                            <img
                                src={avatarPreview}
                                alt="Avatar preview"
                                className="w-20 h-20 object-cover rounded-lg border border-gray-300"
                            />
                        </div>
                    )}
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Microchip ID (optional)</label>
                <input
                    type="text"
                    value={formData.microchipId}
                    onChange={(e) => setFormData({ ...formData, microchipId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
            </div>
            <div className="flex space-x-3 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                    Save Changes
                </button>
            </div>
        </form>
    );
};

// Add Health Record Form Component
const AddHealthRecordForm = ({ onSave, onClose }) => {
    const [formData, setFormData] = useState({
        type: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        veterinarian: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Record Type</label>
                <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                >
                    <option value="">Select type</option>
                    <option value="Checkup">Checkup</option>
                    <option value="Vaccination">Vaccination</option>
                    <option value="Surgery">Surgery</option>
                    <option value="Treatment">Treatment</option>
                    <option value="Test">Test</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Veterinarian</label>
                <input
                    type="text"
                    value={formData.veterinarian}
                    onChange={(e) => setFormData({ ...formData, veterinarian: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
            </div>
            <div className="flex space-x-3 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                    Add Record
                </button>
            </div>
        </form>
    );
};


export default PetDetail; 