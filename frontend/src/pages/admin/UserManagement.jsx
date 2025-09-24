import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { EyeIcon, PencilIcon, TrashIcon, PlusIcon, MagnifyingGlassIcon, UserIcon, XCircleIcon, CheckCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { apiService } from '../../utils/apiService';
import Modal from '../../components/Modal';
import ConfirmationModal from '../../components/ConfirmationModal';

function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [actionLoading, setActionLoading] = useState({});
    const [formErrors, setFormErrors] = useState({});
    const [confirmationModal, setConfirmationModal] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'warning',
        confirmText: 'Confirm',
        onConfirm: null
    });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        role: 'USER'
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await apiService.getAllUsers();
            setUsers(response || []);
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const validateForm = () => {
        const errors = {};

        // Name validation
        if (!formData.name.trim()) {
            errors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            errors.name = 'Name must be at least 2 characters';
        } else if (formData.name.trim().length > 100) {
            errors.name = 'Name must be less than 100 characters';
        }

        // Email validation
        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }

        // Password validation (only for new users)
        if (!editingUser) {
            if (!formData.password) {
                errors.password = 'Password is required';
            } else if (formData.password.length < 6) {
                errors.password = 'Password must be at least 6 characters';
            }
        }

        // Phone validation (optional but if provided, should be valid)
        if (formData.phone && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
            errors.phone = 'Please enter a valid phone number';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const showConfirmation = (title, message, type, confirmText, onConfirm) => {
        setConfirmationModal({
            isOpen: true,
            title,
            message,
            type,
            confirmText,
            onConfirm
        });
    };

    const closeConfirmation = () => {
        setConfirmationModal(prev => ({
            ...prev,
            isOpen: false
        }));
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error('Please fix the form errors before submitting');
            return;
        }

        setIsSubmitting(true);
        try {
            if (editingUser) {
                // Remove password from update data if it's empty
                const updateData = { ...formData };
                if (!updateData.password) {
                    delete updateData.password;
                }
                await apiService.updateUserAdmin(editingUser.id, updateData);
                toast.success('User updated successfully');
            } else {
                await apiService.createUser(formData);
                toast.success('User created successfully');
            }
            setIsModalOpen(false);
            setEditingUser(null);
            resetForm();
            fetchUsers();
        } catch (error) {
            toast.error(error.message || 'Failed to save user');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({
            name: user.name || '',
            email: user.email || '',
            password: '',
            phone: user.phone || '',
            address: user.address || '',
            role: user.role || 'USER'
        });
        setIsModalOpen(true);
    };

    const handleCreate = () => {
        setEditingUser(null);
        resetForm();
        setIsModalOpen(true);
    };

    const handleDelete = (userId) => {
        const user = users.find(u => u.id === userId);
        showConfirmation(
            'Delete User',
            `Are you sure you want to delete "${user?.name || 'this user'}"? This action cannot be undone.`,
            'danger',
            'Delete User',
            async () => {
                setActionLoading(prev => ({ ...prev, [`delete-${userId}`]: true }));
                try {
                    await apiService.deleteUser(userId);
                    toast.success('User deleted successfully');
                    fetchUsers();
                } catch (error) {
                    toast.error('Failed to delete user');
                } finally {
                    setActionLoading(prev => ({ ...prev, [`delete-${userId}`]: false }));
                    closeConfirmation();
                }
            }
        );
    };

    const handleToggleStatus = (userId, currentStatus) => {
        const user = users.find(u => u.id === userId);
        const action = currentStatus ? 'disable' : 'enable';
        const actionCapitalized = action.charAt(0).toUpperCase() + action.slice(1);

        showConfirmation(
            `${actionCapitalized} User`,
            `Are you sure you want to ${action} "${user?.name || 'this user'}"? ${currentStatus ? 'They will not be able to log in until re-enabled.' : 'They will be able to log in and use the system.'}`,
            currentStatus ? 'warning' : 'success',
            actionCapitalized,
            async () => {
                setActionLoading(prev => ({ ...prev, [`toggle-${userId}`]: true }));
                try {
                    if (currentStatus) {
                        await apiService.disableUser(userId);
                        toast.success('User disabled successfully');
                    } else {
                        await apiService.enableUser(userId);
                        toast.success('User enabled successfully');
                    }
                    fetchUsers();
                } catch (error) {
                    toast.error(`Failed to ${action} user`);
                } finally {
                    setActionLoading(prev => ({ ...prev, [`toggle-${userId}`]: false }));
                    closeConfirmation();
                }
            }
        );
    };


    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            password: '',
            phone: '',
            address: '',
            role: 'USER'
        });
        setFormErrors({});
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'ALL' || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getRoleColor = (role) => {
        switch (role) {
            case 'ADMIN':
                return 'bg-purple-100 text-purple-800';
            case 'USER':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (enabled) => {
        return enabled ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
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
                    <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-600">Manage user accounts and permissions</p>
                </div>
                <button
                    onClick={handleCreate}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>Add User</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <UserIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Users</p>
                            <p className="text-2xl font-bold text-gray-900">{users.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <UserIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Admins</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {users.filter(user => user.role === 'ADMIN').length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <UserIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Users</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {users.filter(user => user.enabled !== false).length}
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
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="ALL">All Roles</option>
                            <option value="ADMIN">Admins</option>
                            <option value="USER">Users</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Users List */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Users ({filteredUsers.length})</h3>
                </div>
                <div className="overflow-hidden">
                    {filteredUsers.length > 0 ? (
                        <div className="divide-y divide-gray-200">
                            {filteredUsers.map((user) => (
                                <div key={user.id} className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 border-l-4 border-transparent hover:border-purple-200">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex-shrink-0">
                                                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center">
                                                    <span className="text-sm font-bold text-white">
                                                        {user.name?.charAt(0)?.toUpperCase()}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {user.name}
                                                </p>
                                                <p className="text-sm text-gray-500 truncate">
                                                    {user.email}
                                                </p>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                                                        {user.role}
                                                    </span>
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.enabled)}`}>
                                                        {user.enabled ? 'Active' : 'Disabled'}
                                                    </span>
                                                </div>
                                                {user.phone && (
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {user.phone}
                                                    </p>
                                                )}
                                                {user.address && (
                                                    <p className="text-xs text-gray-500 truncate">
                                                        {user.address}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <div className="text-right">
                                                <p className="text-sm text-gray-500">
                                                    Joined {formatDate(user.createdAt)}
                                                </p>
                                                {user.lastLogin && (
                                                    <p className="text-xs text-gray-400">
                                                        Last login: {formatDate(user.lastLogin)}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => handleToggleStatus(user.id, user.enabled)}
                                                    disabled={actionLoading[`toggle-${user.id}`]}
                                                    className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${user.enabled
                                                        ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                                                        : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                                                        } ${actionLoading[`toggle-${user.id}`] ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'}`}
                                                    title={user.enabled ? 'Disable user' : 'Enable user'}
                                                >
                                                    {actionLoading[`toggle-${user.id}`] ? (
                                                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current"></div>
                                                    ) : user.enabled ? (
                                                        <XMarkIcon className="h-3 w-3" />
                                                    ) : (
                                                        <CheckCircleIcon className="h-3 w-3" />
                                                    )}
                                                    <span className="hidden sm:inline">
                                                        {user.enabled ? 'Disable' : 'Enable'}
                                                    </span>
                                                </button>

                                                <button
                                                    onClick={() => handleEdit(user)}
                                                    className="flex items-center space-x-1 px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-sm"
                                                    title="Edit user"
                                                >
                                                    <PencilIcon className="h-3 w-3" />
                                                    <span className="hidden sm:inline">Edit</span>
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(user.id)}
                                                    disabled={actionLoading[`delete-${user.id}`]}
                                                    className={`flex items-center space-x-1 px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-lg text-sm font-medium transition-all duration-200 ${actionLoading[`delete-${user.id}`] ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'
                                                        }`}
                                                    title="Delete user"
                                                >
                                                    {actionLoading[`delete-${user.id}`] ? (
                                                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current"></div>
                                                    ) : (
                                                        <TrashIcon className="h-3 w-3" />
                                                    )}
                                                    <span className="hidden sm:inline">Delete</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-6 py-8 text-center">
                            <UserIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500">No users found</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingUser ? 'Edit User' : 'Create User'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Name *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${formErrors.name
                                ? 'border-red-300 bg-red-50/50 backdrop-blur-sm'
                                : 'border-gray-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white'
                                }`}
                            placeholder="Enter full name"
                        />
                        {formErrors.name && (
                            <p className="mt-1 text-sm text-red-600 font-medium">{formErrors.name}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Email *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${formErrors.email
                                ? 'border-red-300 bg-red-50/50 backdrop-blur-sm'
                                : 'border-gray-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white'
                                }`}
                            placeholder="Enter email address"
                        />
                        {formErrors.email && (
                            <p className="mt-1 text-sm text-red-600 font-medium">{formErrors.email}</p>
                        )}
                    </div>

                    {!editingUser && (
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                                Password *
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${formErrors.password
                                    ? 'border-red-300 bg-red-50/50 backdrop-blur-sm'
                                    : 'border-gray-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white'
                                    }`}
                                placeholder="Enter password (min 6 characters)"
                            />
                            {formErrors.password && (
                                <p className="mt-1 text-sm text-red-600 font-medium">{formErrors.password}</p>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Phone
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${formErrors.phone
                                ? 'border-red-300 bg-red-50/50 backdrop-blur-sm'
                                : 'border-gray-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white'
                                }`}
                            placeholder="Enter phone number (optional)"
                        />
                        {formErrors.phone && (
                            <p className="mt-1 text-sm text-red-600 font-medium">{formErrors.phone}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Address
                        </label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white resize-none"
                            placeholder="Enter address (optional)"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Role
                        </label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white"
                        >
                            <option value="USER">User</option>
                            <option value="ADMIN">Admin</option>
                        </select>
                    </div>

                    <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200/50">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            disabled={isSubmitting}
                            className="px-6 py-3 text-gray-700 bg-gray-100/70 backdrop-blur-sm rounded-xl hover:bg-gray-200/70 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-lg hover:shadow-xl"
                        >
                            {isSubmitting && (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            )}
                            <span>{editingUser ? 'Update User' : 'Create User'}</span>
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Custom Confirmation Modal */}
            <ConfirmationModal
                isOpen={confirmationModal.isOpen}
                onClose={closeConfirmation}
                onConfirm={confirmationModal.onConfirm}
                title={confirmationModal.title}
                message={confirmationModal.message}
                type={confirmationModal.type}
                confirmText={confirmationModal.confirmText}
                isLoading={Object.values(actionLoading).some(loading => loading)}
            />
        </div>
    );
}

export default UserManagement;
