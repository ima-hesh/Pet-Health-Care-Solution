import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { petsAPI, remindersAPI, ordersAPI } from '../utils/apiService';
import {
    HeartIcon,
    CalendarIcon,
    BellIcon,
    ShoppingBagIcon,
    PlusIcon,
    MapPinIcon,
    ChatBubbleLeftRightIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon,
    ClockIcon,
    ShieldCheckIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
    const { user, token } = useUser();
    const [pets, setPets] = useState([]);

    const [reminders, setReminders] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [petsData, remindersData, ordersData] = await Promise.all([
                    petsAPI.getUserPets(token),
                    remindersAPI.getUserReminders(token),
                    ordersAPI.getUserOrders(token)
                ]);

                setPets(petsData);
                setReminders(remindersData);
                setOrders(ordersData);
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



    // Get upcoming reminders (same logic as Reminders page)
    const upcomingReminders = reminders.filter(reminder =>
        reminder.status === 'PENDING' && new Date(reminder.reminderDate) > new Date()
    ).sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate)).slice(0, 3);

    const recentOrders = orders.slice(0, 3);

    // Calculate upcoming reminders count (same logic as Reminders page)
    const upcomingRemindersCount = reminders.filter(reminder =>
        reminder.status === 'PENDING' && new Date(reminder.reminderDate) > new Date()
    ).length;

    // Calculate total orders count
    const totalOrdersCount = orders.length;

    // Calculate overdue reminders count
    const overdueRemindersCount = reminders.filter(reminder =>
        reminder.status === 'PENDING' && new Date(reminder.reminderDate) < new Date()
    ).length;

    const quickActions = [
        {
            name: 'Add Pet',
            href: '/app/pets',
            icon: PlusIcon,
            description: 'Register a new pet',
            color: 'bg-blue-500'
        },

        {
            name: 'Find Veterinarian',
            href: '/app/veterinarians',
            icon: MapPinIcon,
            description: 'Locate nearby vets',
            color: 'bg-purple-500'
        },
        {
            name: 'AI Chatbot',
            href: '/app/ai-chatbot',
            icon: ChatBubbleLeftRightIcon,
            description: 'Get health advice',
            color: 'bg-orange-500'
        },
        {
            name: 'Marketplace',
            href: '/app/marketplace',
            icon: ShoppingBagIcon,
            description: 'Shop pet supplies',
            color: 'bg-emerald-500'
        }
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-xl p-6 ">
                <h1 className="text-2xl font-bold mb-2">Welcome back, {user?.name}!</h1>
                <p className="text-primary-100">
                    Here's what's happening with your pets today.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <HeartIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Pets</p>
                            <p className="text-2xl font-bold text-gray-900">{pets.length}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <ShoppingBagIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Orders</p>
                            <p className="text-2xl font-bold text-gray-900">{totalOrdersCount}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <CalendarIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Upcoming Reminders</p>
                            <p className="text-2xl font-bold text-gray-900">{upcomingRemindersCount}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <div className="p-2 bg-red-100 rounded-lg">
                            <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Overdue Reminders</p>
                            <p className="text-2xl font-bold text-gray-900">{overdueRemindersCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((action) => (
                        <Link
                            key={action.name}
                            to={action.href}
                            className="group relative bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary-500 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <div>
                                <span className={`inline-flex p-2 rounded-lg ${action.color} text-white`}>
                                    <action.icon className="h-6 w-6" />
                                </span>
                            </div>
                            <div className="mt-4">
                                <h3 className="text-sm font-medium text-gray-900 group-hover:text-primary-600">
                                    {action.name}
                                </h3>
                                <p className="text-sm text-gray-500">{action.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">

                {/* Upcoming Reminders */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Upcoming Reminders</h2>
                        <Link to="/app/reminders" className="text-sm text-primary-600 hover:text-primary-500">
                            View all
                        </Link>
                    </div>
                    {upcomingReminders.length > 0 ? (
                        <div className="space-y-3">
                            {upcomingReminders.map((reminder) => (
                                <div key={reminder.id} className="flex items-center p-3 bg-blue-50 rounded-lg">
                                    <CalendarIcon className="h-5 w-5 text-blue-500 mr-3" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900">{reminder.title}</p>
                                        <p className="text-xs text-gray-500">
                                            Due: {new Date(reminder.reminderDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-center py-4">No upcoming reminders</p>
                    )}
                </div>
            </div>

            {/* Recent Orders */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                    <Link to="/app/orders" className="text-sm text-primary-600 hover:text-primary-500">
                        View all
                    </Link>
                </div>
                {recentOrders.length > 0 ? (
                    <div className="space-y-4">
                        {recentOrders.map((order) => (
                            <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-primary-100 rounded-lg">
                                            <ShoppingBagIcon className="h-5 w-5 text-primary-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-gray-900">{order.orderNumber || `Order #${order.id}`}</h3>
                                            <p className="text-sm text-gray-500">
                                                {new Date(order.orderDate).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-semibold text-gray-900">LKR {order.totalAmount ? order.totalAmount.toFixed(2) : '0.00'}</p>
                                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${order.status === 'delivered'
                                            ? 'bg-green-100 text-green-800'
                                            : order.status === 'processing'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : order.status === 'shipped'
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : 'bg-gray-100 text-gray-800'
                                            }`}>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </span>
                                    </div>
                                </div>

                                {/* Order Items Preview */}
                                <div className="flex items-center space-x-2 mb-3">
                                    <div className="flex -space-x-2">
                                        {order.orderItems && order.orderItems.slice(0, 3).map((orderItem, index) => (
                                            <div key={index} className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white overflow-hidden">
                                                {orderItem.product.image ? (
                                                    <img
                                                        src={orderItem.product.image}
                                                        alt={orderItem.product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <span className="text-xs text-gray-400">🛍️</span>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                        {order.orderItems && order.orderItems.length > 3 && (
                                            <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center">
                                                <span className="text-xs text-gray-600">+{order.orderItems.length - 3}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        {order.orderItems ? order.orderItems.length : 0} item{(order.orderItems ? order.orderItems.length : 0) !== 1 ? 's' : ''} •
                                        {order.orderItems ? order.orderItems.reduce((sum, item) => sum + item.quantity, 0) : 0} total qty
                                    </div>
                                </div>

                                {/* Order Summary */}
                                <div className="flex items-center justify-between text-sm text-gray-600 pt-2 border-t border-gray-100">
                                    <div className="flex items-center space-x-4">
                                        <span>Subtotal: LKR {order.orderItems ? order.orderItems.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2) : '0.00'}</span>
                                        <span>Shipping: LKR 500.00</span>
                                    </div>
                                    <Link
                                        to="/app/orders"
                                        className="text-primary-600 hover:text-primary-700 font-medium"
                                    >
                                        View Details →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <ShoppingBagIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 mb-4">No recent orders</p>
                        <Link to="/app/marketplace" className="btn-primary">
                            Start Shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard; 