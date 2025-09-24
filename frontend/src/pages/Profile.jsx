import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { authAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import {
    UserIcon,
    EnvelopeIcon,
    PhoneIcon,
    MapPinIcon,
    PencilIcon,
    CheckIcon,
    XMarkIcon,
    ShieldCheckIcon,
    ArrowPathIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
    const { user, updateProfile: updateUserContext, token } = useUser();
    const [loading, setLoading] = useState(false);
    const [profileLoading, setProfileLoading] = useState(false);
    const [editing, setEditing] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [hasFetched, setHasFetched] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || ''
    });

    // Function to fetch fresh profile data
    const fetchProfileData = async (isManualRefresh = false) => {
        if (token && (!hasFetched || isManualRefresh)) {
            try {
                setProfileLoading(true);
                console.log('Profile: Fetching fresh profile data...');
                const freshUserData = await authAPI.getCurrentUser();
                console.log('Profile: Fresh profile data fetched:', freshUserData);

                // Update form data with fresh data
                setFormData({
                    name: freshUserData.name || '',
                    email: freshUserData.email || '',
                    phone: freshUserData.phone || '',
                    address: freshUserData.address || ''
                });

                setLastUpdated(new Date());
                setHasFetched(true);

                if (isManualRefresh) {
                    toast.success('Profile data refreshed');
                }
            } catch (error) {
                console.error('Profile: Failed to fetch profile data:', error);
                const errorMessage = error.message || 'Failed to load profile data';
                toast.error(errorMessage);
            } finally {
                setProfileLoading(false);
            }
        }
    };

    // Fetch fresh profile data when component mounts
    useEffect(() => {
        fetchProfileData();
    }, []); // Empty dependency array - run only once on mount

    useEffect(() => {
        if (user && !hasFetched) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || ''
            });
        }
    }, [user, hasFetched]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            console.log('Profile: Updating profile with data:', formData);
            const updatedUser = await authAPI.updateProfile(formData);
            console.log('Profile: Profile updated successfully:', updatedUser);

            // Update the UserContext with the updated user data
            updateUserContext(updatedUser);

            // Update local form data with the response
            setFormData({
                name: updatedUser.name || '',
                email: updatedUser.email || '',
                phone: updatedUser.phone || '',
                address: updatedUser.address || ''
            });

            setEditing(false);
            setLastUpdated(new Date());
            toast.success('Profile updated successfully');
        } catch (error) {
            console.error('Profile: Failed to update profile:', error);
            const errorMessage = error.message || 'Failed to update profile';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || '',
            address: user?.address || ''
        });
        setEditing(false);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Show loading spinner while fetching profile data
    if (profileLoading) {
        return (
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</h1>
                    <p className="text-gray-600">
                        Manage your account information and preferences
                    </p>
                </div>
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    <span className="ml-3 text-gray-600">Loading profile data...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center">
                <div className="flex items-center justify-center gap-4 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
                    <button
                        onClick={() => fetchProfileData(true)}
                        disabled={profileLoading}
                        className="btn-outline flex items-center text-sm"
                        title="Refresh profile data"
                    >
                        <ArrowPathIcon className={`h-4 w-4 mr-1 ${profileLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>
                <p className="text-gray-600">
                    Manage your account information and preferences
                </p>
                {lastUpdated && (
                    <p className="text-sm text-gray-500 mt-1">
                        Last updated: {lastUpdated.toLocaleString()}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Information */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Information */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                                <UserIcon className="h-5 w-5 mr-2" />
                                Basic Information
                            </h2>
                            {!editing && (
                                <button
                                    onClick={() => setEditing(true)}
                                    className="btn-outline flex items-center text-sm"
                                >
                                    <PencilIcon className="h-4 w-4 mr-1" />
                                    Edit
                                </button>
                            )}
                        </div>

                        {editing ? (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Address</label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="input-field"
                                        rows="3"
                                    />
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary flex items-center"
                                    >
                                        {loading ? (
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        ) : (
                                            <CheckIcon className="h-4 w-4 mr-1" />
                                        )}
                                        Save Changes
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="btn-secondary flex items-center"
                                    >
                                        <XMarkIcon className="h-4 w-4 mr-1" />
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <UserIcon className="h-5 w-5 text-gray-400" />
                                    <div>
                                        <p className="text-sm text-gray-500">Full Name</p>
                                        <p className="font-medium text-gray-900">{formData.name || user?.name}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                                    <div>
                                        <p className="text-sm text-gray-500">Email Address</p>
                                        <p className="font-medium text-gray-900">{formData.email || user?.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <PhoneIcon className="h-5 w-5 text-gray-400" />
                                    <div>
                                        <p className="text-sm text-gray-500">Phone Number</p>
                                        <p className="font-medium text-gray-900">{formData.phone || user?.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3">
                                    <MapPinIcon className="h-5 w-5 text-gray-400 mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Address</p>
                                        <p className="font-medium text-gray-900">{formData.address || user?.address}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Profile Avatar */}
                    <div className="card text-center">
                        <div className="w-24 h-24 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                            <UserIcon className="h-12 w-12 text-primary-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">{formData.name || user?.name}</h3>
                        <p className="text-sm text-gray-600">Member since {formatDate(user?.createdAt)}</p>
                    </div>

                    {/* Account Status */}
                    <div className="card">
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <ShieldCheckIcon className="h-5 w-5 mr-2" />
                            Account Status
                        </h3>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Account Status</span>
                                <span className={`px-2 py-1 text-xs rounded-full ${user?.enabled
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                    }`}>
                                    {user?.enabled ? 'Active' : 'Disabled'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Role</span>
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                    {user?.role || 'USER'}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Last Login</span>
                                <span className="text-sm text-gray-900">
                                    {user?.lastLogin
                                        ? formatDate(user.lastLogin)
                                        : 'Never'
                                    }
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile; 