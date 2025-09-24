import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import {
    MagnifyingGlassIcon,
    ClipboardDocumentListIcon,
    UserIcon,
    CurrencyDollarIcon,
    CalendarIcon,
    PencilIcon,
    CheckIcon,
    XMarkIcon,
    EyeIcon,
    XMarkIcon as CloseIcon,
    TruckIcon,
    CreditCardIcon,
    MapPinIcon,
    DocumentTextIcon
} from '@heroicons/react/24/outline';
import { apiService } from '../../utils/apiService';

function OrderManagement() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [editingOrder, setEditingOrder] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [updating, setUpdating] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderModal, setShowOrderModal] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await apiService.getAllOrders();
            setOrders(response || []);
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.id?.toString().includes(searchTerm) ||
            order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.user?.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const orderStatuses = [...new Set(orders.map(order => order.status).filter(Boolean))];
    const availableStatuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

    const formatCurrency = (amount) => {
        return `LKR ${amount ? amount.toFixed(2) : '0.00'}`;
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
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

    const getStatusColor = (status) => {
        switch (status?.toUpperCase()) {
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-800';
            case 'PROCESSING':
                return 'bg-blue-100 text-blue-800';
            case 'SHIPPED':
                return 'bg-purple-100 text-purple-800';
            case 'DELIVERED':
                return 'bg-green-100 text-green-800';
            case 'CANCELLED':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getTotalRevenue = () => {
        return orders.reduce((sum, order) => sum + (order.totalAmount || order.total || 0), 0);
    };

    const getMonthlyRevenue = () => {
        const currentDate = new Date();
        return orders
            .filter(order => {
                const orderDate = new Date(order.createdAt || order.orderDate);
                return orderDate.getMonth() === currentDate.getMonth() &&
                    orderDate.getFullYear() === currentDate.getFullYear();
            })
            .reduce((sum, order) => sum + (order.totalAmount || order.total || 0), 0);
    };

    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            setUpdating(true);
            const updatedOrder = await apiService.updateOrderStatus(orderId, newStatus);

            // Update the order in the local state
            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order.id === orderId ? updatedOrder : order
                )
            );

            toast.success('Order status updated successfully');
            setEditingOrder(null);
            setSelectedStatus('');
        } catch (error) {
            toast.error('Failed to update order status');
            console.error('Error updating order status:', error);
        } finally {
            setUpdating(false);
        }
    };

    const startEditing = (order) => {
        setEditingOrder(order.id);
        setSelectedStatus(order.status);
    };

    const cancelEditing = () => {
        setEditingOrder(null);
        setSelectedStatus('');
    };

    const orderStatusOptions = [
        { value: 'PENDING', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
        { value: 'PROCESSING', label: 'Processing', color: 'bg-blue-100 text-blue-800' },
        { value: 'SHIPPED', label: 'Shipped', color: 'bg-purple-100 text-purple-800' },
        { value: 'DELIVERED', label: 'Delivered', color: 'bg-green-100 text-green-800' },
        { value: 'CANCELLED', label: 'Cancelled', color: 'bg-red-100 text-red-800' }
    ];

    const openOrderModal = (order) => {
        setSelectedOrder(order);
        setShowOrderModal(true);
    };

    const closeOrderModal = () => {
        setSelectedOrder(null);
        setShowOrderModal(false);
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
                    <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
                    <p className="text-gray-600">View and monitor customer orders</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <ClipboardDocumentListIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Orders</p>
                            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                            <p className="text-2xl font-bold text-gray-900">{formatCurrency(getTotalRevenue())}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <CurrencyDollarIcon className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">This Month</p>
                            <p className="text-2xl font-bold text-gray-900">{formatCurrency(getMonthlyRevenue())}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <ClipboardDocumentListIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {orders.filter(order => order.status === 'PENDING').length}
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
                                placeholder="Search orders..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="ALL">All Statuses</option>
                            {availableStatuses.map(status => (
                                <option key={status} value={status}>
                                    {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Orders List */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Orders ({filteredOrders.length})</h3>
                </div>
                <div className="overflow-hidden">
                    {filteredOrders.length > 0 ? (
                        <div className="divide-y divide-gray-200">
                            {filteredOrders.map((order) => (
                                <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start space-x-4 flex-1">
                                            <div className="flex-shrink-0">
                                                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg">
                                                    <ClipboardDocumentListIcon className="h-7 w-7 text-white" />
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex items-center space-x-3">
                                                        <h3 className="text-xl font-bold text-gray-900">
                                                            Order #{order.id}
                                                        </h3>
                                                        {editingOrder === order.id ? (
                                                            <div className="flex items-center space-x-2">
                                                                <select
                                                                    value={selectedStatus}
                                                                    onChange={(e) => setSelectedStatus(e.target.value)}
                                                                    className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                                    disabled={updating}
                                                                >
                                                                    {orderStatusOptions.map(option => (
                                                                        <option key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                                <button
                                                                    onClick={() => handleStatusUpdate(order.id, selectedStatus)}
                                                                    disabled={updating || selectedStatus === order.status}
                                                                    className="p-2 text-green-600 hover:bg-green-100 rounded-lg disabled:opacity-50 transition-colors"
                                                                >
                                                                    <CheckIcon className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={cancelEditing}
                                                                    disabled={updating}
                                                                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg disabled:opacity-50 transition-colors"
                                                                >
                                                                    <XMarkIcon className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center space-x-2">
                                                                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                                                                    {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || 'Unknown'}
                                                                </span>
                                                                <button
                                                                    onClick={() => startEditing(order)}
                                                                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                                                    title="Edit status"
                                                                >
                                                                    <PencilIcon className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-2xl font-bold text-gray-900">
                                                            {formatCurrency(order.totalAmount || order.total || 0)}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            {order.orderItems?.length || 0} item{(order.orderItems?.length || 0) !== 1 ? 's' : ''}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                                    <div className="space-y-2">
                                                        <div className="flex items-center text-sm text-gray-600">
                                                            <CalendarIcon className="h-4 w-4 mr-2 text-gray-400" />
                                                            <span>Ordered: {formatDate(order.createdAt || order.orderDate)}</span>
                                                        </div>
                                                        <div className="flex items-center text-sm text-gray-600">
                                                            <CreditCardIcon className="h-4 w-4 mr-2 text-gray-400" />
                                                            <span>Payment: {order.paymentMethod || 'N/A'}</span>
                                                        </div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        {order.shippingAddress && (
                                                            <div className="flex items-start text-sm text-gray-600">
                                                                <MapPinIcon className="h-4 w-4 mr-2 text-gray-400 mt-0.5 flex-shrink-0" />
                                                                <span className="line-clamp-2">{order.shippingAddress}</span>
                                                            </div>
                                                        )}
                                                        {order.notes && (
                                                            <div className="flex items-start text-sm text-gray-600">
                                                                <DocumentTextIcon className="h-4 w-4 mr-2 text-gray-400 mt-0.5 flex-shrink-0" />
                                                                <span className="line-clamp-2">{order.notes}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                {order.orderItems && order.orderItems.length > 0 && (
                                                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                                        <p className="text-sm font-medium text-gray-700 mb-2">
                                                            Products ({order.orderItems.length} items)
                                                        </p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {order.orderItems.slice(0, 4).map((item, index) => (
                                                                <div key={index} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                                                                    {item.product?.image ? (
                                                                        <img
                                                                            src={getImageUrl(item.product.image)}
                                                                            alt={item.product?.name || 'Product'}
                                                                            className="w-8 h-8 rounded object-cover"
                                                                            onError={(e) => {
                                                                                e.target.style.display = 'none';
                                                                                e.target.nextSibling.style.display = 'flex';
                                                                            }}
                                                                        />
                                                                    ) : null}
                                                                    <div className={`w-8 h-8 rounded bg-gray-100 flex items-center justify-center ${item.product?.image ? 'hidden' : 'flex'}`}>
                                                                        <span className="text-xs text-gray-400">📦</span>
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-xs font-medium text-gray-900 line-clamp-1">
                                                                            {item.product?.name || 'Unknown Product'}
                                                                        </p>
                                                                        <p className="text-xs text-gray-500">
                                                                            Qty: {item.quantity} × {formatCurrency(item.unitPrice || 0)}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                            {order.orderItems.length > 4 && (
                                                                <div className="flex items-center justify-center bg-white px-3 py-2 rounded-lg border border-gray-200 text-xs text-gray-500">
                                                                    +{order.orderItems.length - 4} more
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex flex-col space-y-2 ml-4">
                                            <button
                                                onClick={() => openOrderModal(order)}
                                                className="inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
                                            >
                                                <EyeIcon className="h-4 w-4 mr-2" />
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => startEditing(order)}
                                                disabled={editingOrder === order.id || updating}
                                                className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 transition-colors"
                                            >
                                                <PencilIcon className="h-4 w-4 mr-2" />
                                                Edit Status
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-6 py-8 text-center">
                            <ClipboardDocumentListIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500">No orders found</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Order Details Modal */}
            {showOrderModal && selectedOrder && (
                <div className="fixed inset-0 backdrop-blur-[2px] overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-2xl rounded-xl bg-white backdrop-blur-md">
                        <div className="mt-3">
                            {/* Modal Header */}
                            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                                <div className="flex items-center space-x-3">
                                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                                        <ClipboardDocumentListIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">
                                            Order #{selectedOrder.id}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            {formatDate(selectedOrder.createdAt || selectedOrder.orderDate)}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={closeOrderModal}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <CloseIcon className="h-6 w-6" />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="mt-6 space-y-6">
                                {/* Order Status */}
                                <div className="flex items-center justify-between">
                                    <h4 className="text-sm font-medium text-gray-900">Status</h4>
                                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${getStatusColor(selectedOrder.status)}`}>
                                        {selectedOrder.status?.charAt(0).toUpperCase() + selectedOrder.status?.slice(1) || 'Unknown'}
                                    </span>
                                </div>


                                {/* Order Items */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-3">Order Items</h4>
                                    <div className="space-y-3">
                                        {selectedOrder.orderItems?.map((item, index) => (
                                            <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                                {item.product?.image ? (
                                                    <img
                                                        src={getImageUrl(item.product.image)}
                                                        alt={item.product?.name || 'Product'}
                                                        className="w-16 h-16 rounded-lg object-cover"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            e.target.nextSibling.style.display = 'flex';
                                                        }}
                                                    />
                                                ) : null}
                                                <div className={`w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center ${item.product?.image ? 'hidden' : 'flex'}`}>
                                                    <span className="text-2xl text-gray-400">📦</span>
                                                </div>
                                                <div className="flex-1">
                                                    <h5 className="font-medium text-gray-900">{item.product?.name || 'Unknown Product'}</h5>
                                                    <p className="text-sm text-gray-500">{item.product?.category || 'N/A'}</p>
                                                    <p className="text-sm text-gray-500">Brand: {item.product?.brand || 'N/A'}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-gray-900">
                                                        {formatCurrency(item.unitPrice || 0)}
                                                    </p>
                                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        Total: {formatCurrency(item.totalPrice || 0)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Order Summary */}
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <h4 className="text-sm font-medium text-gray-900 mb-3">Order Summary</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Subtotal</span>
                                            <span className="font-medium">{formatCurrency(selectedOrder.totalAmount || 0)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Payment Method</span>
                                            <span className="font-medium">{selectedOrder.paymentMethod || 'N/A'}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Shipping Address</span>
                                            <span className="font-medium text-right max-w-xs">
                                                {selectedOrder.shippingAddress || 'Not provided'}
                                            </span>
                                        </div>
                                        {selectedOrder.billingAddress && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Billing Address</span>
                                                <span className="font-medium text-right max-w-xs">
                                                    {selectedOrder.billingAddress}
                                                </span>
                                            </div>
                                        )}
                                        {selectedOrder.notes && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Notes</span>
                                                <span className="font-medium text-right max-w-xs">
                                                    {selectedOrder.notes}
                                                </span>
                                            </div>
                                        )}
                                        <div className="border-t border-gray-200 pt-2">
                                            <div className="flex justify-between text-lg font-bold">
                                                <span>Total</span>
                                                <span>{formatCurrency(selectedOrder.totalAmount || 0)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
                                <button
                                    onClick={closeOrderModal}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                >
                                    Close
                                </button>
                                <button
                                    onClick={() => {
                                        closeOrderModal();
                                        startEditing(selectedOrder);
                                    }}
                                    className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                                >
                                    Edit Status
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default OrderManagement;
