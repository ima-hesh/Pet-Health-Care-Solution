import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import {
    MagnifyingGlassIcon,
    UserIcon,
    MapPinIcon,
    PhoneIcon,
    GlobeAltIcon,
    ClockIcon,
    PlusIcon,
    PencilIcon,
    TrashIcon,
    EyeIcon,
    XCircleIcon
} from '@heroicons/react/24/outline';
import { vetsAPI } from '../../utils/apiService';
import Modal from '../../components/Modal';
import ConfirmationModal from '../../components/ConfirmationModal';

function VeterinarianManagement() {
    const [veterinarians, setVeterinarians] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingVet, setEditingVet] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [districtFilter, setDistrictFilter] = useState('ALL');
    const [imagePreview, setImagePreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [actionLoading, setActionLoading] = useState({});
    const [confirmation, setConfirmation] = useState(null);
    const [formErrors, setFormErrors] = useState({});
    const [formData, setFormData] = useState({
        name: '',
        specialization: '',
        clinic: '',
        address: '',
        district: '',
        city: '',
        phone: '',
        email: '',
        website: '',
        description: '',
        workingHours: '',
        latitude: '',
        longitude: '',
        active: true,
        image: null
    });

    useEffect(() => {
        fetchVeterinarians();
    }, []);

    const fetchVeterinarians = async () => {
        try {
            setLoading(true);
            const response = await vetsAPI.getAllVets();
            setVeterinarians(response || []);
        } catch (error) {
            console.error('Error fetching veterinarians:', error);
            toast.error('Failed to fetch veterinarians');
        } finally {
            setLoading(false);
        }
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

    const validateForm = () => {
        const errors = {};

        if (!formData.name.trim()) {
            errors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            errors.name = 'Name must be at least 2 characters';
        }

        if (!formData.specialization.trim()) {
            errors.specialization = 'Specialization is required';
        }

        if (!formData.clinic.trim()) {
            errors.clinic = 'Clinic is required';
        }

        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }

        if (formData.phone && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, ''))) {
            errors.phone = 'Please enter a valid phone number';
        }

        if (formData.website && !/^https?:\/\/.+/.test(formData.website)) {
            errors.website = 'Please enter a valid website URL (include http:// or https://)';
        }

        if (formData.latitude && (isNaN(formData.latitude) || formData.latitude < -90 || formData.latitude > 90)) {
            errors.latitude = 'Latitude must be a number between -90 and 90';
        }

        if (formData.longitude && (isNaN(formData.longitude) || formData.longitude < -180 || formData.longitude > 180)) {
            errors.longitude = 'Longitude must be a number between -180 and 180';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                image: file
            }));

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setFormData(prev => ({
            ...prev,
            image: null
        }));
        setImagePreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error('Please fix the form errors before submitting');
            return;
        }

        setIsSubmitting(true);
        try {
            if (editingVet) {
                // For updates, send all fields including existing image URL
                const updateData = {
                    id: editingVet.id,
                    name: formData.name,
                    specialization: formData.specialization,
                    clinic: formData.clinic,
                    address: formData.address,
                    district: formData.district,
                    city: formData.city,
                    phone: formData.phone,
                    email: formData.email,
                    website: formData.website,
                    description: formData.description,
                    workingHours: formData.workingHours,
                    latitude: formData.latitude ? parseFloat(formData.latitude) : null,
                    longitude: formData.longitude ? parseFloat(formData.longitude) : null,
                    active: formData.active,
                    image: formData.image ? null : editingVet.image // Keep existing image if no new image
                };

                if (formData.image) {
                    // If new image is provided, first update the vet data, then upload image
                    await vetsAPI.update(editingVet.id, updateData);

                    // Upload the new image
                    const imageFormData = new FormData();
                    imageFormData.append('file', formData.image);
                    await vetsAPI.uploadImage(editingVet.id, imageFormData);
                } else {
                    // If no new image, use regular update
                    await vetsAPI.update(editingVet.id, updateData);
                }
                toast.success('Veterinarian updated successfully');
            } else {
                // For creation, use FormData for image upload
                const submitData = new FormData();
                submitData.append('name', formData.name);
                submitData.append('specialization', formData.specialization);
                submitData.append('clinic', formData.clinic);
                submitData.append('address', formData.address);
                submitData.append('district', formData.district);
                submitData.append('city', formData.city);
                submitData.append('phone', formData.phone);
                submitData.append('email', formData.email);
                submitData.append('website', formData.website);
                submitData.append('description', formData.description);
                submitData.append('workingHours', formData.workingHours);
                submitData.append('latitude', formData.latitude || '');
                submitData.append('longitude', formData.longitude || '');
                submitData.append('active', formData.active);

                if (formData.image) {
                    submitData.append('file', formData.image);
                }

                await vetsAPI.createWithImage(submitData);
                toast.success('Veterinarian created successfully');
            }
            setIsModalOpen(false);
            setEditingVet(null);
            resetForm();
            fetchVeterinarians();
        } catch (error) {
            toast.error(error.message || 'Failed to save veterinarian');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (vet) => {
        setEditingVet(vet);
        setFormData({
            name: vet.name || '',
            specialization: vet.specialization || '',
            clinic: vet.clinic || '',
            address: vet.address || '',
            district: vet.district || '',
            city: vet.city || '',
            phone: vet.phone || '',
            email: vet.email || '',
            website: vet.website || '',
            description: vet.description || '',
            workingHours: vet.workingHours || '',
            latitude: vet.latitude || '',
            longitude: vet.longitude || '',
            active: vet.active !== undefined ? vet.active : true,
            image: null
        });
        setImagePreview(vet.image || null);
        setIsModalOpen(true);
    };

    const handleCreate = () => {
        setEditingVet(null);
        resetForm();
        setIsModalOpen(true);
    };

    const handleDelete = (vet) => {
        showConfirmation(
            'Delete Veterinarian',
            `Are you sure you want to delete "${vet.name}"? This action cannot be undone.`,
            'danger',
            'Delete',
            async () => {
                setActionLoading(prev => ({ ...prev, [`delete-${vet.id}`]: true }));
                try {
                    await vetsAPI.delete(vet.id);
                    toast.success('Veterinarian deleted successfully');
                    fetchVeterinarians();
                } catch (error) {
                    toast.error('Failed to delete veterinarian');
                } finally {
                    setActionLoading(prev => ({ ...prev, [`delete-${vet.id}`]: false }));
                    closeConfirmation();
                }
            }
        );
    };

    const resetForm = () => {
        setFormData({
            name: '',
            specialization: '',
            clinic: '',
            address: '',
            district: '',
            city: '',
            phone: '',
            email: '',
            website: '',
            description: '',
            workingHours: '',
            latitude: '',
            longitude: '',
            active: true,
            image: null
        });
        setImagePreview(null);
        setFormErrors({});
    };

    const filteredVeterinarians = veterinarians.filter(vet => {
        const matchesSearch = vet.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vet.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vet.clinic?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDistrict = districtFilter === 'ALL' || vet.district === districtFilter;
        return matchesSearch && matchesDistrict;
    });

    const districts = [...new Set(veterinarians.map(vet => vet.district).filter(Boolean))];

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Veterinarian Management</h1>
                    <p className="text-gray-600">Manage veterinarian profiles and information</p>
                </div>
                <button
                    onClick={handleCreate}
                    className="btn-primary flex items-center space-x-2"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>Add Veterinarian</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <UserIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Vets</p>
                            <p className="text-2xl font-bold text-gray-900">{veterinarians.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <MapPinIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Districts</p>
                            <p className="text-2xl font-bold text-gray-900">{districts.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <ClockIcon className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">With Working Hours</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {veterinarians.filter(vet => vet.workingHours).length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <GlobeAltIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">With Website</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {veterinarians.filter(vet => vet.website).length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search veterinarians..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={districtFilter}
                            onChange={(e) => setDistrictFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="ALL">All Districts</option>
                            {districts.map(district => (
                                <option key={district} value={district}>{district}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Veterinarians List */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Veterinarians ({filteredVeterinarians.length})</h3>
                </div>
                <div className="overflow-hidden">
                    {filteredVeterinarians.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                            {filteredVeterinarians.map((vet) => (
                                <div key={vet.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group">
                                    {/* Header with Image and Status */}
                                    <div className="relative h-48 overflow-hidden">
                                        {vet.image ? (
                                            <img
                                                src={getImageUrl(vet.image)}
                                                alt={vet.name}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div className={`w-full h-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center ${vet.image ? 'hidden' : 'flex'}`}>
                                            <UserIcon className="h-16 w-16 text-white" />
                                        </div>

                                        {/* Status Badge */}
                                        <div className="absolute top-4 right-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm shadow-lg ${vet.active ? 'text-green-800' : 'text-red-800'
                                                }`}>
                                                {vet.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="absolute top-4 left-4 flex space-x-2">
                                            <button
                                                onClick={() => handleEdit(vet)}
                                                className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
                                                title="Edit veterinarian"
                                            >
                                                <PencilIcon className="h-4 w-4 text-gray-700" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(vet)}
                                                disabled={actionLoading[`delete-${vet.id}`]}
                                                className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg disabled:opacity-50"
                                                title="Delete veterinarian"
                                            >
                                                {actionLoading[`delete-${vet.id}`] ? (
                                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                                                ) : (
                                                    <TrashIcon className="h-4 w-4 text-red-600" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        {/* Name and Specialization */}
                                        <div className="mb-4">
                                            <h4 className="text-xl font-bold text-gray-900 mb-1">{vet.name}</h4>
                                            <p className="text-purple-600 font-medium text-sm mb-1">{vet.specialization}</p>
                                            <p className="text-gray-600 text-sm">{vet.clinic}</p>
                                        </div>

                                        {/* Location and Contact Grid */}
                                        <div className="grid grid-cols-1 gap-3 mb-4">
                                            {(vet.city || vet.district) && (
                                                <div className="bg-gray-50 rounded-lg p-3">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <MapPinIcon className="h-4 w-4 text-gray-500" />
                                                        <span className="text-xs font-medium text-gray-500">Location</span>
                                                    </div>
                                                    <p className="text-sm font-semibold text-gray-900">{vet.city || vet.district}</p>
                                                </div>
                                            )}

                                            {vet.phone && (
                                                <div className="bg-gray-50 rounded-lg p-3">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <PhoneIcon className="h-4 w-4 text-gray-500" />
                                                        <span className="text-xs font-medium text-gray-500">Phone</span>
                                                    </div>
                                                    <p className="text-sm font-semibold text-gray-900">{vet.phone}</p>
                                                </div>
                                            )}

                                            {vet.email && (
                                                <div className="bg-gray-50 rounded-lg p-3">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <span className="text-xs font-medium text-gray-500">Email</span>
                                                    </div>
                                                    <p className="text-sm font-semibold text-gray-900">{vet.email}</p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Working Hours */}
                                        {vet.workingHours && (
                                            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                                                <div className="flex items-start space-x-2">
                                                    <ClockIcon className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                                                    <div>
                                                        <p className="text-xs font-medium text-blue-700 mb-1">Working Hours</p>
                                                        <p className="text-xs text-blue-600">{vet.workingHours}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Website Link */}
                                        {vet.website && (
                                            <div className="mb-4">
                                                <a
                                                    href={vet.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-800 transition-colors"
                                                >
                                                    <GlobeAltIcon className="h-4 w-4" />
                                                    <span>Visit Website</span>
                                                </a>
                                            </div>
                                        )}

                                        {/* Description */}
                                        {vet.description && (
                                            <div className="mb-4">
                                                <p className="text-sm text-gray-600 line-clamp-2">{vet.description}</p>
                                            </div>
                                        )}

                                        {/* Registration Date */}
                                        <div className="pt-4 border-t border-gray-100">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                                    <span className="text-xs text-gray-500">Added</span>
                                                </div>
                                                <span className="text-xs text-gray-600 font-medium">
                                                    {formatDate(vet.createdAt)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-6 py-8 text-center">
                            <UserIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500">No veterinarians found</p>
                            <p className="text-sm text-gray-400 mt-2">
                                {searchTerm || districtFilter !== 'ALL'
                                    ? 'Try adjusting your search or filter criteria'
                                    : 'No veterinarians have been added yet'
                                }
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                        {editingVet ? 'Edit Veterinarian' : 'Add New Veterinarian'}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${formErrors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    required
                                />
                                {formErrors.name && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Specialization *
                                </label>
                                <input
                                    type="text"
                                    name="specialization"
                                    value={formData.specialization}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${formErrors.specialization ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    required
                                />
                                {formErrors.specialization && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.specialization}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Clinic *
                                </label>
                                <input
                                    type="text"
                                    name="clinic"
                                    value={formData.clinic}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${formErrors.clinic ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                    required
                                />
                                {formErrors.clinic && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.clinic}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    District
                                </label>
                                <input
                                    type="text"
                                    name="district"
                                    value={formData.district}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                City
                            </label>
                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Address
                            </label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                rows={2}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${formErrors.phone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                />
                                {formErrors.phone && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${formErrors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                        }`}
                                />
                                {formErrors.email && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Website
                            </label>
                            <input
                                type="url"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="Brief description about the veterinarian..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Working Hours
                            </label>
                            <input
                                type="text"
                                name="workingHours"
                                value={formData.workingHours}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder="e.g., Mon-Fri: 9AM-5PM, Sat: 9AM-1PM"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Latitude
                                </label>
                                <input
                                    type="number"
                                    step="any"
                                    name="latitude"
                                    value={formData.latitude}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="e.g., 6.9271"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Longitude
                                </label>
                                <input
                                    type="number"
                                    step="any"
                                    name="longitude"
                                    value={formData.longitude}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="e.g., 79.8612"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="active"
                                checked={formData.active}
                                onChange={(e) => setFormData(prev => ({
                                    ...prev,
                                    active: e.target.checked
                                }))}
                                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-900">
                                Active veterinarian
                            </label>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Profile Image
                            </label>
                            <div className="flex items-center space-x-4">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                                {imagePreview && (
                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        className="p-1 text-red-600 hover:text-red-800"
                                    >
                                        <XCircleIcon className="h-5 w-5" />
                                    </button>
                                )}
                            </div>
                            {imagePreview && (
                                <div className="mt-2">
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="h-20 w-20 rounded-lg object-cover"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end space-x-3 pt-4">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                        <span>{editingVet ? 'Updating...' : 'Creating...'}</span>
                                    </>
                                ) : (
                                    <span>{editingVet ? 'Update' : 'Create'}</span>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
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
}

export default VeterinarianManagement;