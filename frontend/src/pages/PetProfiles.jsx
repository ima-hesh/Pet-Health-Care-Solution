import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { apiService } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal';
import ConfirmationModal from '../components/ConfirmationModal';
import {
    PlusIcon,
    PencilIcon,
    TrashIcon,
    HeartIcon
} from '@heroicons/react/24/outline';

const PetProfiles = () => {
    const { token } = useUser();
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingPet, setEditingPet] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [actionLoading, setActionLoading] = useState({});
    const [confirmation, setConfirmation] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'dog',
        breed: '',
        age: '',
        weight: '',
        color: '',
        microchipId: '',
        avatar: ''
    });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);

    useEffect(() => {
        fetchPets();
    }, [token]);

    const fetchPets = async () => {
        try {
            const petsData = await apiService.getUserPets();
            setPets(petsData);
        } catch (error) {
            toast.error('Failed to fetch pets');
        } finally {
            setLoading(false);
        }
    };

    const showConfirmation = (title, message, type, confirmText, onConfirm) => {
        setConfirmation({
            title,
            message,
            type,
            confirmText,
            onConfirm
        });
    };

    const closeConfirmation = () => {
        setConfirmation(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (editingPet) {
                // Prepare the data to send, including the existing avatar URL
                const dataToSend = { ...formData };

                // If there's a new avatar file, upload it first and get the new URL
                if (avatarFile) {
                    const formDataToUpload = new FormData();
                    formDataToUpload.append('file', avatarFile);
                    const newAvatarUrl = await apiService.uploadPetAvatar(editingPet.id, formDataToUpload);
                    dataToSend.avatar = newAvatarUrl; // Update with new avatar URL
                }
                // If no new file is selected, dataToSend.avatar already contains the existing URL

                // Update the pet data with the correct avatar URL
                await apiService.updatePet(editingPet.id, dataToSend);

                toast.success('Pet updated successfully');
            } else {
                // For new pets, use the backend's create with image endpoint
                const formDataToSend = new FormData();
                formDataToSend.append('name', formData.name);
                formDataToSend.append('type', formData.type);
                formDataToSend.append('age', formData.age.toString());

                if (formData.breed) formDataToSend.append('breed', formData.breed);
                if (formData.weight) formDataToSend.append('weight', formData.weight.toString());
                if (formData.color) formDataToSend.append('color', formData.color);
                if (formData.microchipId) formDataToSend.append('microchipId', formData.microchipId);

                // Add avatar file if selected
                if (avatarFile) {
                    formDataToSend.append('file', avatarFile);
                }

                await apiService.createPetWithImage(formDataToSend);
                toast.success('Pet added successfully');
            }
            setShowAddModal(false);
            setEditingPet(null);
            resetForm();
            fetchPets();
        } catch (error) {
            toast.error(error.message || 'Failed to save pet');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = (pet) => {
        showConfirmation(
            'Delete Pet',
            `Are you sure you want to delete "${pet.name}"? This action cannot be undone.`,
            'danger',
            'Delete',
            async () => {
                setActionLoading(prev => ({ ...prev, [`delete-${pet.id}`]: true }));
                try {
                    await apiService.deletePet(pet.id);
                    toast.success('Pet deleted successfully');
                    fetchPets();
                } catch (error) {
                    toast.error('Failed to delete pet');
                } finally {
                    setActionLoading(prev => ({ ...prev, [`delete-${pet.id}`]: false }));
                    closeConfirmation();
                }
            }
        );
    };

    const resetForm = () => {
        setFormData({
            name: '',
            type: 'dog',
            breed: '',
            age: '',
            weight: '',
            color: '',
            microchipId: '',
            avatar: ''
        });
        setAvatarFile(null);
        setAvatarPreview(null);
    };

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

    const openEditModal = (pet) => {
        setEditingPet(pet);
        setFormData({
            name: pet.name,
            type: pet.type,
            breed: pet.breed,
            age: pet.age.toString(),
            weight: pet.weight.toString(),
            color: pet.color,
            microchipId: pet.microchipId,
            avatar: pet.avatar || '' // Include existing avatar URL
        });
        // Set the existing avatar as preview
        setAvatarPreview(pet.avatar || null);
        setAvatarFile(null); // Reset file selection
        setShowAddModal(true);
    };

    const getPetTypeIcon = (type) => {
        return type === 'dog' ? '🐕' : type === 'cat' ? '🐱' : '🐾';
    };

    const getImageUrl = (imageUrl) => {
        if (!imageUrl) return null;

        // If it's already a Cloudinary URL, return as is
        if (imageUrl.includes('cloudinary.com')) {
            return imageUrl;
        }

        // If it's a relative URL, make it absolute
        if (imageUrl.startsWith('/')) {
            return `${window.location.origin}${imageUrl}`;
        }

        return imageUrl;
    };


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
                    <h1 className="text-2xl font-bold text-gray-900">Pet Profiles</h1>
                    <p className="text-gray-600">Manage your pets' information and health records</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center"
                >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Add Pet
                </button>
            </div>

            {/* Pets Grid */}
            {pets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pets.map((pet) => (
                        <div key={pet.id} className="group relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                            {/* Card Header with Image */}
                            <div className="relative h-48 bg-purple-600 flex items-center justify-center p-4">
                                {pet.avatar ? (
                                    <img
                                        src={getImageUrl(pet.avatar)}
                                        alt={`${pet.name} avatar`}
                                        className="max-w-full max-h-full object-contain object-center rounded-lg"
                                        style={{
                                            objectPosition: 'center center',
                                            maxHeight: 'calc(100% - 2rem)',
                                            maxWidth: 'calc(100% - 2rem)'
                                        }}
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'flex';
                                        }}
                                        onLoad={(e) => {
                                            e.target.style.display = 'block';
                                            e.target.nextSibling.style.display = 'none';
                                        }}
                                        loading="lazy"
                                    />
                                ) : null}
                                <div className={`w-full h-full flex items-center justify-center ${pet.avatar ? 'hidden' : 'flex'}`}>
                                    <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                                        <span className="text-4xl">{getPetTypeIcon(pet.type)}</span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="absolute top-3 right-3 flex space-x-1">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            openEditModal(pet);
                                        }}
                                        className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-all duration-200 shadow-sm"
                                        title="Edit pet"
                                    >
                                        <PencilIcon className="h-4 w-4 text-gray-600" />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(pet);
                                        }}
                                        disabled={actionLoading[`delete-${pet.id}`]}
                                        className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-all duration-200 shadow-sm disabled:opacity-50"
                                        title="Delete pet"
                                    >
                                        {actionLoading[`delete-${pet.id}`] ? (
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                                        ) : (
                                            <TrashIcon className="h-4 w-4 text-red-500" />
                                        )}
                                    </button>
                                </div>

                                {/* Pet Type Badge */}
                                <div className="absolute bottom-3 left-3">
                                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-700 capitalize">
                                        {pet.type}
                                    </span>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-5">
                                {/* Pet Name and Breed */}
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{pet.name}</h3>
                                    <p className="text-sm text-gray-500 capitalize">{pet.breed || 'Mixed Breed'}</p>
                                </div>

                                {/* Pet Info Grid */}
                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="bg-gray-50 rounded-lg p-3">
                                        <div className="flex items-center space-x-2 mb-1">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                            <span className="text-xs text-gray-500 font-medium">Age</span>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-900">{pet.age} years</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-3">
                                        <div className="flex items-center space-x-2 mb-1">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            <span className="text-xs text-gray-500 font-medium">Weight</span>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-900">{pet.weight} kg</p>
                                    </div>
                                </div>

                                {/* Color and Microchip */}
                                {pet.color && (
                                    <div className="mb-4">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                            <span className="text-xs text-gray-500 font-medium">Color</span>
                                        </div>
                                        <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full capitalize">
                                            {pet.color}
                                        </span>
                                    </div>
                                )}

                                {pet.microchipId && (
                                    <div className="mb-4">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                            <span className="text-xs text-gray-500 font-medium">Microchip ID</span>
                                        </div>
                                        <span className="text-xs font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded border">
                                            {pet.microchipId}
                                        </span>
                                    </div>
                                )}

                                {/* Action Button */}
                                <Link
                                    to={`/app/pets/${pet.id}`}
                                    className="w-full bg-purple-600 text-white text-center py-2.5 rounded-lg font-medium hover:bg-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 group-hover:shadow-lg"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <span>View Details</span>
                                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <HeartIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No pets yet</h3>
                    <p className="text-gray-500 mb-6">Add your first pet to get started with health tracking</p>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                    >
                        Add Your First Pet
                    </button>
                </div>
            )}

            {/* Add/Edit Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => {
                    setShowAddModal(false);
                    setEditingPet(null);
                    resetForm();
                }}
                title={editingPet ? 'Edit Pet' : 'Add New Pet'}
                size="md"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="form-label">Pet Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="input-field"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="form-label">Type</label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                className="input-field"
                            >
                                <option value="dog">Dog</option>
                                <option value="cat">Cat</option>
                                <option value="bird">Bird</option>
                                <option value="fish">Fish</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="form-label">Age (years)</label>
                            <input
                                type="number"
                                value={formData.age}
                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                className="input-field"
                                min="0"
                                max="30"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="form-label">Breed</label>
                        <input
                            type="text"
                            value={formData.breed}
                            onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                            className="input-field"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="form-label">Weight (kg)</label>
                            <input
                                type="number"
                                value={formData.weight}
                                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                className="input-field"
                                min="0"
                                step="0.1"
                            />
                        </div>
                        <div>
                            <label className="form-label">Color</label>
                            <input
                                type="text"
                                value={formData.color}
                                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                className="input-field"
                            />
                        </div>
                    </div>

                    {/* Avatar Upload */}
                    <div>
                        <label className="form-label">Pet Avatar (optional)</label>
                        <div className="space-y-3">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="input-field"
                            />
                            {avatarPreview && (
                                <div className="mt-2">
                                    <p className="text-sm text-gray-600 mb-2">
                                        {editingPet && !avatarFile ? 'Current avatar:' : 'Preview:'}
                                    </p>
                                    <img
                                        src={avatarPreview}
                                        alt="Avatar preview"
                                        className="w-20 h-20 object-cover object-center rounded-lg border border-gray-300"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="form-label">Microchip ID (optional)</label>
                        <input
                            type="text"
                            value={formData.microchipId}
                            onChange={(e) => setFormData({ ...formData, microchipId: e.target.value })}
                            className="input-field"
                        />
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    <span>{editingPet ? 'Updating...' : 'Adding...'}</span>
                                </>
                            ) : (
                                <span>{editingPet ? 'Update Pet' : 'Add Pet'}</span>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setShowAddModal(false);
                                setEditingPet(null);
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
                    title={confirmation.title}
                    message={confirmation.message}
                    type={confirmation.type}
                    confirmText={confirmation.confirmText}
                    onConfirm={confirmation.onConfirm}
                />
            )}
        </div>
    );
};

export default PetProfiles; 