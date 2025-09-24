import { useState, useEffect } from 'react';
import { vetsAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
    MapPinIcon,
    PhoneIcon,
    EnvelopeIcon,
    ClockIcon,
    StarIcon,
    MagnifyingGlassIcon,
    FunnelIcon,
    GlobeAltIcon,
    BuildingOfficeIcon,
    UserIcon
} from '@heroicons/react/24/outline';

// Fix for default markers in react-leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const VeterinarianLocator = () => {
    const [veterinarians, setVeterinarians] = useState([]);
    const [filteredVets, setFilteredVets] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [selectedSpecialization, setSelectedSpecialization] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [selectedVet, setSelectedVet] = useState(null);
    const [showMap, setShowMap] = useState(true);

    // Colombo center coordinates
    const colomboCenter = [6.9271, 79.8612];

    useEffect(() => {
        fetchVeterinarians();
    }, []);

    useEffect(() => {
        filterVeterinarians();
    }, [veterinarians, searchTerm, selectedDistrict, selectedSpecialization, sortBy]);

    const fetchVeterinarians = async () => {
        try {
            const [vetsData, districtsData] = await Promise.all([
                vetsAPI.getAllVets(),
                vetsAPI.getDistricts()
            ]);
            setVeterinarians(vetsData);
            setDistricts(districtsData);
        } catch (error) {
            toast.error('Failed to fetch veterinarians');
        } finally {
            setLoading(false);
        }
    };

    const filterVeterinarians = () => {
        let filtered = [...veterinarians];

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(vet =>
                vet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vet.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vet.clinic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vet.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vet.district.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by district
        if (selectedDistrict) {
            filtered = filtered.filter(vet => vet.district === selectedDistrict);
        }

        // Filter by specialization
        if (selectedSpecialization) {
            filtered = filtered.filter(vet => vet.specialization === selectedSpecialization);
        }

        // Sort veterinarians
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'clinic':
                    return a.clinic.localeCompare(b.clinic);
                case 'district':
                    return a.district.localeCompare(b.district);
                case 'specialization':
                    return a.specialization.localeCompare(b.specialization);
                default:
                    return a.name.localeCompare(b.name);
            }
        });

        setFilteredVets(filtered);
    };

    const getSpecializations = () => {
        return [...new Set(veterinarians.map(vet => vet.specialization))];
    };

    const getDistricts = () => {
        return [...new Set(veterinarians.map(vet => vet.district))];
    };

    const formatWorkingHours = (hours) => {
        if (!hours) return 'Not specified';
        return hours;
    };

    const isOpenNow = (hours) => {
        if (!hours) return false;
        const now = new Date();
        const currentDay = now.toLocaleDateString('en-US', { weekday: 'short' }).toLowerCase();
        const currentTime = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

        // Simple check for common patterns
        if (hours.toLowerCase().includes('closed') || hours.toLowerCase().includes('closed')) {
            return false;
        }

        // For now, return true if working hours are specified (can be enhanced with more sophisticated parsing)
        return true;
    };

    const handleVetClick = (vet) => {
        setSelectedVet(vet);
    };

    const createCustomIcon = (isSelected = false) => {
        return L.divIcon({
            className: 'custom-marker',
            html: `<div class="w-8 h-8 bg-${isSelected ? 'red' : 'blue'}-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                </svg>
            </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 32]
        });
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
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Veterinarians in Sri Lanka</h1>
                <p className="text-gray-600">
                    Locate qualified veterinarians and their clinics across Sri Lanka
                </p>
            </div>

            {/* Search and Filters */}
            <div className="card">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* Search */}
                    <div className="lg:col-span-2">
                        <div className="relative">
                            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search veterinarians, clinics, or locations..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field pl-10"
                            />
                        </div>
                    </div>

                    {/* District Filter */}
                    <div>
                        <select
                            value={selectedDistrict}
                            onChange={(e) => setSelectedDistrict(e.target.value)}
                            className="input-field"
                        >
                            <option value="">All Districts</option>
                            {getDistricts().map((district) => (
                                <option key={district} value={district}>
                                    {district}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Specialization Filter */}
                    <div>
                        <select
                            value={selectedSpecialization}
                            onChange={(e) => setSelectedSpecialization(e.target.value)}
                            className="input-field"
                        >
                            <option value="">All Specializations</option>
                            {getSpecializations().map((spec) => (
                                <option key={spec} value={spec}>
                                    {spec}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Sort */}
                    <div>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="input-field"
                        >
                            <option value="name">Sort by Name</option>
                            <option value="clinic">Sort by Clinic</option>
                            <option value="district">Sort by District</option>
                            <option value="specialization">Sort by Specialization</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Toggle View */}
            <div className="flex justify-center">
                <div className="bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setShowMap(true)}
                        className={`px-4 py-2 rounded-md transition-colors ${showMap ? 'bg-white shadow-sm' : 'text-gray-600'
                            }`}
                    >
                        Map View
                    </button>
                    <button
                        onClick={() => setShowMap(false)}
                        className={`px-4 py-2 rounded-md transition-colors ${!showMap ? 'bg-white shadow-sm' : 'text-gray-600'
                            }`}
                    >
                        List View
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Map or List */}
                <div className="space-y-4">
                    {showMap ? (
                        <div className="card p-0 overflow-hidden">
                            <div className="h-96">
                                <MapContainer
                                    center={colomboCenter}
                                    zoom={12}
                                    style={{ height: '100%', width: '100%' }}
                                >
                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    />
                                    {filteredVets.map((vet) => (
                                        <Marker
                                            key={vet.id}
                                            position={[vet.latitude, vet.longitude]}
                                            icon={createCustomIcon(selectedVet?.id === vet.id)}
                                            eventHandlers={{
                                                click: () => handleVetClick(vet)
                                            }}
                                        >
                                            <Popup>
                                                <div className="p-2">
                                                    <h3 className="font-semibold text-gray-900">{vet.name}</h3>
                                                    <p className="text-sm text-gray-600">{vet.clinic}</p>
                                                    <p className="text-sm text-gray-600">{vet.specialization}</p>
                                                    <p className="text-sm text-gray-500">{vet.address}</p>
                                                    <div className="mt-2 flex items-center space-x-2">
                                                        <PhoneIcon className="h-4 w-4 text-gray-400" />
                                                        <span className="text-sm">{vet.phone}</span>
                                                    </div>
                                                </div>
                                            </Popup>
                                        </Marker>
                                    ))}
                                </MapContainer>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredVets.length > 0 ? (
                                filteredVets.map((vet) => (
                                    <div
                                        key={vet.id}
                                        className={`card cursor-pointer transition-all duration-200 ${selectedVet?.id === vet.id
                                            ? 'ring-2 ring-primary-500 bg-primary-50'
                                            : 'hover:shadow-md'
                                            }`}
                                        onClick={() => handleVetClick(vet)}
                                    >
                                        <div className="flex items-start space-x-4">
                                            <img
                                                src={vet.image}
                                                alt={vet.name}
                                                className="w-16 h-16 rounded-lg object-cover"
                                            />
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="text-lg font-semibold text-gray-900">{vet.name}</h3>
                                                </div>
                                                <p className="text-sm text-primary-600 font-medium">{vet.clinic}</p>
                                                <p className="text-sm text-gray-600">{vet.specialization}</p>
                                                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                                                    <div className="flex items-center space-x-1">
                                                        <MapPinIcon className="h-4 w-4" />
                                                        <span>{vet.district}</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1">
                                                        <ClockIcon className="h-4 w-4" />
                                                        <span className={isOpenNow(vet.workingHours) ? 'text-green-600' : 'text-gray-600'}>
                                                            {isOpenNow(vet.workingHours) ? 'Open Now' : 'Check Hours'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12">
                                    <MapPinIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">No veterinarians found</h3>
                                    <p className="text-gray-500">Try adjusting your search criteria</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Veterinarian Details */}
                <div className="space-y-4">
                    {selectedVet ? (
                        <div className="card">
                            <div className="flex items-start space-x-4 mb-6">
                                <img
                                    src={selectedVet.image}
                                    alt={selectedVet.name}
                                    className="w-20 h-20 rounded-lg object-cover"
                                />
                                <div className="flex-1">
                                    <h2 className="text-xl font-bold text-gray-900">{selectedVet.name}</h2>
                                    <p className="text-primary-600 font-medium">{selectedVet.clinic}</p>
                                    <p className="text-gray-600">{selectedVet.specialization}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {/* Contact Information */}
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                                        <BuildingOfficeIcon className="h-5 w-5 mr-2" />
                                        Contact Information
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center space-x-2">
                                            <MapPinIcon className="h-4 w-4 text-gray-400" />
                                            <span>{selectedVet.address}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <PhoneIcon className="h-4 w-4 text-gray-400" />
                                            <a href={`tel:${selectedVet.phone}`} className="text-primary-600 hover:text-primary-700">
                                                {selectedVet.phone}
                                            </a>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                                            <a href={`mailto:${selectedVet.email}`} className="text-primary-600 hover:text-primary-700">
                                                {selectedVet.email}
                                            </a>
                                        </div>
                                        {selectedVet.website && (
                                            <div className="flex items-center space-x-2">
                                                <GlobeAltIcon className="h-4 w-4 text-gray-400" />
                                                <a href={selectedVet.website} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700">
                                                    Visit Website
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">About</h3>
                                    <p className="text-sm text-gray-600">{selectedVet.description}</p>
                                </div>

                                {/* Working Hours */}
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                                        <ClockIcon className="h-5 w-5 mr-2" />
                                        Working Hours
                                    </h3>
                                    <div className="text-sm">
                                        <p className="text-gray-900 leading-relaxed">
                                            {selectedVet.workingHours || 'Not specified'}
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="pt-4 border-t border-gray-200">
                                    <a
                                        href={`mailto:${selectedVet.email}`}
                                        className="btn-primary w-full text-center flex items-center justify-center"
                                    >
                                        <EnvelopeIcon className="h-5 w-5 mr-2" />
                                        Send Email
                                    </a>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="card text-center py-12">
                            <UserIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Veterinarian</h3>
                            <p className="text-gray-500">
                                Click on a veterinarian from the map or list to view their details
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Results Count */}
            <div className="text-center text-gray-600">
                Showing {filteredVets.length} of {veterinarians.length} veterinarians
            </div>
        </div>
    );
};

export default VeterinarianLocator;