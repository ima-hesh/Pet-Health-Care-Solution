import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { apiService } from '../../utils/apiService';
import {
    UserIcon,
    CubeIcon,
    ClipboardDocumentListIcon,
    HeartIcon,
    MapPinIcon,
    BellIcon,
    CurrencyDollarIcon,
    ChartBarIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon
} from '@heroicons/react/24/outline';

const AdminDashboard = () => {
    const { user, token } = useUser();
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalPets: 0,
        totalVeterinarians: 0,
        totalRevenue: 0,
        pendingOrders: 0,
        activeProducts: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [recentUsers, setRecentUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [
                    usersData,
                    productsData,
                    ordersData,
                    petsData,
                    veterinariansData
                ] = await Promise.all([
                    apiService.getAllUsers(),
                    apiService.getAllProducts(),
                    apiService.getAllOrders(),
                    apiService.getAllPets(),
                    apiService.getAllVeterinarians()
                ]);

                // Calculate statistics
                const totalUsers = usersData?.length || 0;
                const totalProducts = productsData?.length || 0;
                const totalOrders = ordersData?.length || 0;
                const totalPets = petsData?.length || 0;
                const totalVeterinarians = veterinariansData?.length || 0;

                // Calculate revenue
                const totalRevenue = ordersData?.reduce((sum, order) => {
                    return sum + (parseFloat(order.totalAmount || order.total) || 0);
                }, 0) || 0;

                // Count pending orders
                const pendingOrders = ordersData?.filter(order =>
                    order.status === 'pending' || order.status === 'processing'
                ).length || 0;

                // Count active products
                const activeProducts = productsData?.filter(product =>
                    product.active === true
                ).length || 0;

                // Get recent data
                const recentOrders = ordersData?.slice(0, 5) || [];
                const recentUsers = usersData?.slice(0, 5) || [];

                setStats({
                    totalUsers,
                    totalProducts,
                    totalOrders,
                    totalPets,
                    totalVeterinarians,
                    totalRevenue,
                    pendingOrders,
                    activeProducts
                });

                setRecentOrders(recentOrders);
                setRecentUsers(recentUsers);

            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchDashboardData();
        }
    }, [token]);

    const quickActions = [
        {
            name: 'Manage Users',
            href: '/admin/users',
            icon: UserIcon,
            description: 'View and manage user accounts',
            color: 'bg-blue-500',
            count: stats.totalUsers
        },
        {
            name: 'Manage Products',
            href: '/admin/products',
            icon: CubeIcon,
            description: 'Manage product catalog',
            color: 'bg-green-500',
            count: stats.totalProducts
        },
        {
            name: 'Manage Orders',
            href: '/admin/orders',
            icon: ClipboardDocumentListIcon,
            description: 'Process and track orders',
            color: 'bg-purple-500',
            count: stats.totalOrders
        },
        {
            name: 'Manage Pets',
            href: '/admin/pets',
            icon: HeartIcon,
            description: 'View pet registrations',
            color: 'bg-pink-500',
            count: stats.totalPets
        },
        {
            name: 'Manage Veterinarians',
            href: '/admin/veterinarians',
            icon: MapPinIcon,
            description: 'Manage vet profiles',
            color: 'bg-orange-500',
            count: stats.totalVeterinarians
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-purple-500 to-purple-700 rounded-xl p-6 text-white">
                <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-purple-100">
                    Welcome back, {user?.name}! Here's an overview of your platform.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <UserIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Users</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <CubeIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Products</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <ClipboardDocumentListIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Orders</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <CurrencyDollarIcon className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                            <p className="text-2xl font-bold text-gray-900">LKR {stats.totalRevenue.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-pink-100 rounded-lg">
                            <HeartIcon className="h-6 w-6 text-pink-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Registered Pets</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalPets}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                            <MapPinIcon className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Veterinarians</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalVeterinarians}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-red-100 rounded-lg">
                            <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.pendingOrders}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-emerald-100 rounded-lg">
                            <CheckCircleIcon className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Products</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.activeProducts}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {quickActions.map((action) => (
                        <Link
                            key={action.name}
                            to={action.href}
                            className="group relative bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-purple-500 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between">
                                <span className={`inline-flex p-2 rounded-lg ${action.color} text-white`}>
                                    <action.icon className="h-6 w-6" />
                                </span>
                                <span className="text-2xl font-bold text-gray-900">{action.count}</span>
                            </div>
                            <div className="mt-4">
                                <h3 className="text-sm font-medium text-gray-900 group-hover:text-purple-600">
                                    {action.name}
                                </h3>
                                <p className="text-sm text-gray-500">{action.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                        <Link to="/admin/orders" className="text-sm text-purple-600 hover:text-purple-500">
                            View all
                        </Link>
                    </div>
                    {recentOrders.length > 0 ? (
                        <div className="space-y-4">
                            {recentOrders.map((order) => (
                                <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-purple-100 rounded-lg">
                                                <ClipboardDocumentListIcon className="h-5 w-5 text-purple-600" />
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-gray-900">Order #{order.id}</h3>
                                                <p className="text-sm text-gray-500">
                                                    {order.user?.name || 'Unknown User'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-semibold text-gray-900">LKR {order.totalAmount || order.total || 0}</p>
                                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                                                    order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                        'bg-gray-100 text-gray-800'
                                                }`}>
                                                {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || 'Unknown'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        {new Date(order.orderDate).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <ClipboardDocumentListIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500">No recent orders</p>
                        </div>
                    )}
                </div>

                {/* Recent Users */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Recent Users</h2>
                        <Link to="/admin/users" className="text-sm text-purple-600 hover:text-purple-500">
                            View all
                        </Link>
                    </div>
                    {recentUsers.length > 0 ? (
                        <div className="space-y-4">
                            {recentUsers.map((user) => (
                                <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-blue-100 rounded-lg">
                                            <UserIcon className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900">{user.name}</h3>
                                            <p className="text-sm text-gray-500">{user.email}</p>
                                            <p className="text-xs text-gray-400">
                                                Role: {user.role || 'USER'}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                                                user.role === 'VETERINARIAN' ? 'bg-green-100 text-green-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                {user.role || 'USER'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <UserIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500">No recent users</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
