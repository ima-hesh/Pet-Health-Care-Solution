import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import {
    MagnifyingGlassIcon,
    HeartIcon,
    CalendarIcon,
    EyeIcon,
    FunnelIcon,
    XMarkIcon,
    TagIcon,
    SparklesIcon
} from '@heroicons/react/24/outline';
import { petsAPI } from '../../utils/apiService';
import Modal from '../../components/Modal';

function PetManagement() {
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');
    const [ageFilter, setAgeFilter] = useState('ALL');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedPet, setSelectedPet] = useState(null);
    const [showPetModal, setShowPetModal] = useState(false);

    useEffect(() => {
        fetchPets();
    }, []);

    const fetchPets = async () => {
        try {
            setLoading(true);
            const response = await petsAPI.getAllPets();
            setPets(response || []);
        } catch (error) {
            console.error('Error fetching pets:', error);
            toast.error('Failed to fetch pets');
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


    const petTypes = ['Dog', 'Cat', 'Bird', 'Fish', 'Rabbit', 'Hamster', 'Other'];
    const ageRanges = [
        { value: 'ALL', label: 'All Ages' },
        { value: '0-1', label: '0-1 years' },
        { value: '1-3', label: '1-3 years' },
        { value: '3-5', label: '3-5 years' },
        { value: '5-10', label: '5-10 years' },
        { value: '10+', label: '10+ years' }
    ];

    const filteredPets = pets.filter(pet => {
        const matchesSearch = pet.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pet.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pet.breed?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pet.color?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType = typeFilter === 'ALL' || pet.type === typeFilter;

        const matchesAge = ageFilter === 'ALL' || (() => {
            const age = pet.age || 0;
            switch (ageFilter) {
                case '0-1': return age >= 0 && age <= 1;
                case '1-3': return age > 1 && age <= 3;
                case '3-5': return age > 3 && age <= 5;
                case '5-10': return age > 5 && age <= 10;
                case '10+': return age > 10;
                default: return true;
            }
        })();

        return matchesSearch && matchesType && matchesAge;
    });

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getPetTypeCount = (type) => {
        return pets.filter(pet => pet.type === type || pet.type === type.toLowerCase()).length;
    };

    const handleViewPet = (pet) => {
        setSelectedPet(pet);
        setShowPetModal(true);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setTypeFilter('ALL');
        setAgeFilter('ALL');
    };

    const getPetTypeIcon = (type) => {
        const icons = {
            'dog': '🐕',
            'cat': '🐱',
            'bird': '🐦',
            'fish': '🐠',
            'rabbit': '🐰',
            'hamster': '🐹',
            'other': '🐾',
            'Dog': '🐕',
            'Cat': '🐱',
            'Bird': '🐦',
            'Fish': '🐠',
            'Rabbit': '🐰',
            'Hamster': '🐹',
            'Other': '🐾'
        };
        return icons[type] || '🐾';
    };

    const getPetTypeColor = (type) => {
        const colors = {
            'dog': 'from-blue-500 to-blue-600',
            'cat': 'from-orange-500 to-orange-600',
            'bird': 'from-green-500 to-green-600',
            'fish': 'from-cyan-500 to-cyan-600',
            'rabbit': 'from-pink-500 to-pink-600',
            'hamster': 'from-yellow-500 to-yellow-600',
            'other': 'from-purple-500 to-purple-600',
            'Dog': 'from-blue-500 to-blue-600',
            'Cat': 'from-orange-500 to-orange-600',
            'Bird': 'from-green-500 to-green-600',
            'Fish': 'from-cyan-500 to-cyan-600',
            'Rabbit': 'from-pink-500 to-pink-600',
            'Hamster': 'from-yellow-500 to-yellow-600',
            'Other': 'from-purple-500 to-purple-600'
        };
        return colors[type] || 'from-purple-500 to-purple-600';
    };

    const capitalizeType = (type) => {
        if (!type) return 'Pet';
        return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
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
                    <h1 className="text-3xl font-bold text-gray-900">Pet Management</h1>
                    <p className="text-gray-600 mt-1">Manage and monitor all registered pets</p>
                </div>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <FunnelIcon className="h-4 w-4" />
                        <span>Filters</span>
                    </button>
                    <div className="text-sm text-gray-500 bg-blue-50 px-3 py-2 rounded-lg">
                        Read-only view
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-lg p-6 border border-purple-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Total Pets</p>
                            <p className="text-3xl font-bold text-gray-900">{pets.length}</p>
                            <p className="text-xs text-gray-500 mt-1">All registered pets</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl">
                            <HeartIcon className="h-6 w-6 text-white" />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-6 border border-blue-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Dogs</p>
                            <p className="text-3xl font-bold text-gray-900">{getPetTypeCount('Dog')}</p>
                            <p className="text-xs text-gray-500 mt-1">🐕 Canine friends</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl">
                            <span className="text-2xl">🐕</span>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl shadow-lg p-6 border border-orange-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Cats</p>
                            <p className="text-3xl font-bold text-gray-900">{getPetTypeCount('Cat')}</p>
                            <p className="text-xs text-gray-500 mt-1">🐱 Feline companions</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl">
                            <span className="text-2xl">🐱</span>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-6 border border-green-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Other Pets</p>
                            <p className="text-3xl font-bold text-gray-900">{pets.length - getPetTypeCount('Dog') - getPetTypeCount('Cat')}</p>
                            <p className="text-xs text-gray-500 mt-1">🐾 Various species</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                            <span className="text-2xl">🐾</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Quick Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <MagnifyingGlassIcon className="h-5 w-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search pets by name, type, breed, or color..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 focus:bg-white transition-colors"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 focus:bg-white transition-colors"
                        >
                            <option value="ALL">All Types</option>
                            {petTypes.map(type => (
                                <option key={type} value={type}>
                                    {getPetTypeIcon(type)} {type}
                                </option>
                            ))}
                        </select>
                        <select
                            value={ageFilter}
                            onChange={(e) => setAgeFilter(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 focus:bg-white transition-colors"
                        >
                            {ageRanges.map(range => (
                                <option key={range.value} value={range.value}>
                                    {range.label}
                                </option>
                            ))}
                        </select>
                        {(searchTerm || typeFilter !== 'ALL' || ageFilter !== 'ALL') && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center space-x-2 px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-colors"
                            >
                                <XMarkIcon className="h-4 w-4" />
                                <span>Clear</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Pets Grid */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">
                        Pets ({filteredPets.length})
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <SparklesIcon className="h-4 w-4" />
                        <span>Showing {filteredPets.length} of {pets.length} pets</span>
                    </div>
                </div>

                {filteredPets.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredPets.map((pet) => (
                            <div key={pet.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group">
                                {/* Pet Header with Image */}
                                <div className="relative h-48 overflow-hidden">
                                    {pet.avatar ? (
                                        <img
                                            src={getImageUrl(pet.avatar)}
                                            alt={pet.name}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.nextSibling.style.display = 'flex';
                                            }}
                                        />
                                    ) : null}
                                    <div className={`w-full h-full bg-gradient-to-br ${getPetTypeColor(pet.type)} flex items-center justify-center ${pet.avatar ? 'hidden' : 'flex'}`}>
                                        <span className="text-6xl">{getPetTypeIcon(pet.type)}</span>
                                    </div>

                                    {/* Type Badge */}
                                    <div className="absolute top-4 right-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-gray-800 shadow-lg">
                                            {getPetTypeIcon(pet.type)} {capitalizeType(pet.type)}
                                        </span>
                                    </div>

                                    {/* View Button */}
                                    <div className="absolute top-4 left-4">
                                        <button
                                            onClick={() => handleViewPet(pet)}
                                            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
                                            title="View details"
                                        >
                                            <EyeIcon className="h-4 w-4 text-gray-700" />
                                        </button>
                                    </div>
                                </div>

                                {/* Pet Info */}
                                <div className="p-6">
                                    {/* Name and Type */}
                                    <div className="mb-4">
                                        <h4 className="text-xl font-bold text-gray-900 mb-1">{pet.name}</h4>
                                        <p className="text-sm text-gray-600">{pet.breed || 'Mixed Breed'}</p>
                                    </div>

                                    {/* Pet Details Grid */}
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <div className="bg-gray-50 rounded-lg p-3">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <CalendarIcon className="h-4 w-4 text-gray-500" />
                                                <span className="text-xs font-medium text-gray-500">Age</span>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-900">{pet.age || 0} years</p>
                                        </div>
                                        <div className="bg-gray-50 rounded-lg p-3">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <TagIcon className="h-4 w-4 text-gray-500" />
                                                <span className="text-xs font-medium text-gray-500">Weight</span>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-900">{pet.weight || 'N/A'} kg</p>
                                        </div>
                                    </div>

                                    {/* Color and Microchip */}
                                    <div className="space-y-2 mb-4">
                                        {pet.color && (
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-500">Color</span>
                                                <span className="font-medium text-gray-900">{pet.color}</span>
                                            </div>
                                        )}
                                        {pet.microchipId && (
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-500">Microchip</span>
                                                <span className="font-mono text-xs text-gray-600">{pet.microchipId}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Registration Date */}
                                    <div className="pt-4 border-t border-gray-100">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                                <span className="text-xs text-gray-500">Registered</span>
                                            </div>
                                            <span className="text-xs text-gray-600 font-medium">
                                                {formatDate(pet.createdAt)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                            <HeartIcon className="h-12 w-12 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No pets found</h3>
                        <p className="text-gray-500 mb-4">
                            {searchTerm || typeFilter !== 'ALL' || ageFilter !== 'ALL'
                                ? 'Try adjusting your search or filter criteria'
                                : 'No pets have been registered yet'
                            }
                        </p>
                        {(searchTerm || typeFilter !== 'ALL' || ageFilter !== 'ALL') && (
                            <button
                                onClick={clearFilters}
                                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                Clear Filters
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Pet Details Modal */}
            {showPetModal && selectedPet && (
                <Modal
                    isOpen={showPetModal}
                    onClose={() => setShowPetModal(false)}
                    title={`${selectedPet.name} Details`}
                    size="lg"
                >
                    <div className="space-y-6">
                        {/* Pet Image and Basic Info */}
                        <div className="flex items-start space-x-6">
                            <div className="flex-shrink-0">
                                {selectedPet.avatar ? (
                                    <img
                                        src={getImageUrl(selectedPet.avatar)}
                                        alt={selectedPet.name}
                                        className="w-24 h-24 rounded-2xl object-cover"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'flex';
                                        }}
                                    />
                                ) : null}
                                <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${getPetTypeColor(selectedPet.type)} flex items-center justify-center ${selectedPet.avatar ? 'hidden' : 'flex'}`}>
                                    <span className="text-4xl">{getPetTypeIcon(selectedPet.type)}</span>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedPet.name}</h3>
                                <p className="text-lg text-gray-600 mb-1">{selectedPet.breed || 'Mixed Breed'}</p>
                                <div className="flex items-center space-x-2">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 text-purple-800">
                                        {getPetTypeIcon(selectedPet.type)} {capitalizeType(selectedPet.type)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Pet Details Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="flex items-center space-x-2 mb-2">
                                    <CalendarIcon className="h-5 w-5 text-gray-500" />
                                    <span className="font-medium text-gray-700">Age</span>
                                </div>
                                <p className="text-xl font-bold text-gray-900">{selectedPet.age || 0} years</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="flex items-center space-x-2 mb-2">
                                    <TagIcon className="h-5 w-5 text-gray-500" />
                                    <span className="font-medium text-gray-700">Weight</span>
                                </div>
                                <p className="text-xl font-bold text-gray-900">{selectedPet.weight || 'N/A'} kg</p>
                            </div>
                        </div>

                        {/* Additional Details */}
                        <div className="space-y-4">
                            {selectedPet.color && (
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-medium text-gray-700">Color</span>
                                    <span className="text-gray-900">{selectedPet.color}</span>
                                </div>
                            )}
                            {selectedPet.microchipId && (
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-medium text-gray-700">Microchip ID</span>
                                    <span className="font-mono text-gray-900">{selectedPet.microchipId}</span>
                                </div>
                            )}
                            <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                <span className="font-medium text-gray-700">Registration Date</span>
                                <span className="text-gray-900">{formatDate(selectedPet.createdAt)}</span>
                            </div>
                        </div>

                        {/* Close Button */}
                        <div className="flex justify-end pt-4">
                            <button
                                onClick={() => setShowPetModal(false)}
                                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </Modal>
            )}

        </div>
    );
}

export default PetManagement;
