import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { apiService } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import {
    ShoppingBagIcon,
    EyeIcon,
    TruckIcon,
    CheckCircleIcon,
    ClockIcon,
    ExclamationTriangleIcon,
    ArrowPathIcon,
    StarIcon,
    ChatBubbleLeftIcon
} from '@heroicons/react/24/outline';

const Orders = () => {
    const { user, token } = useUser();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const ordersData = await apiService.getUserOrders();
            setOrders(ordersData);
        } catch (error) {
            toast.error('Failed to load orders');
            console.error('Error loading orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setShowOrderModal(true);
    };

    const handleAddReview = async (reviewData) => {
        try {
            await apiService.addProductReview({
                productId: reviewData.productId,
                userId: user.id,
                rating: reviewData.rating,
                comment: reviewData.comment,
                date: new Date().toISOString()
            });
            setShowReviewModal(false);
            toast.success('Review added successfully');
        } catch (error) {
            toast.error('Failed to add review');
        }
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'processing':
                return 'bg-blue-100 text-blue-800';
            case 'shipped':
                return 'bg-purple-100 text-purple-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status) => {
        switch (status.toLowerCase()) {
            case 'pending':
                return <ClockIcon className="h-4 w-4" />;
            case 'processing':
                return <ArrowPathIcon className="h-4 w-4" />;
            case 'shipped':
                return <TruckIcon className="h-4 w-4" />;
            case 'delivered':
                return <CheckCircleIcon className="h-4 w-4" />;
            case 'cancelled':
                return <ExclamationTriangleIcon className="h-4 w-4" />;
            default:
                return <ClockIcon className="h-4 w-4" />;
        }
    };

    const filteredOrders = orders.filter(order => {
        if (filter === 'all') return true;
        return order.status.toLowerCase() === filter.toLowerCase();
    });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                            <p className="text-gray-600 mt-1">Track your order history and status</p>
                        </div>
                        <button
                            onClick={loadOrders}
                            className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                        >
                            <ArrowPathIcon className="h-4 w-4" />
                            <span>Refresh</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Filter Tabs */}
                <div className="bg-white rounded-xl shadow-sm mb-8">
                    <div className="border-b border-gray-200">
                        <nav className="flex space-x-8 px-6">
                            {[
                                { id: 'all', label: 'All Orders', count: orders.length },
                                { id: 'pending', label: 'Pending', count: orders.filter(o => o.status.toLowerCase() === 'pending').length },
                                { id: 'processing', label: 'Processing', count: orders.filter(o => o.status.toLowerCase() === 'processing').length },
                                { id: 'shipped', label: 'Shipped', count: orders.filter(o => o.status.toLowerCase() === 'shipped').length },
                                { id: 'delivered', label: 'Delivered', count: orders.filter(o => o.status.toLowerCase() === 'delivered').length }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setFilter(tab.id)}
                                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${filter === tab.id
                                        ? 'border-primary-500 text-primary-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    <span>{tab.label}</span>
                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                                        {tab.count}
                                    </span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Orders List */}
                {filteredOrders.length > 0 ? (
                    <div className="space-y-6">
                        {filteredOrders.map((order) => (
                            <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                                {/* Order Header */}
                                <div className="p-6 border-b border-gray-200">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className="p-2 bg-primary-100 rounded-lg">
                                                <ShoppingBagIcon className="h-6 w-6 text-primary-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">Order #{order.id}</h3>
                                                <p className="text-sm text-gray-600">
                                                    Placed on {new Date(order.orderDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                                                {getStatusIcon(order.status)}
                                                <span>{order.status}</span>
                                            </span>
                                            <button
                                                onClick={() => handleViewOrder(order)}
                                                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
                                            >
                                                <EyeIcon className="h-4 w-4" />
                                                <span className="text-sm font-medium">View Details</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {order.orderItems.map((orderItem, index) => (
                                            <div key={index} className="flex items-center space-x-4">
                                                <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                                                    {orderItem.product.image ? (
                                                        <img
                                                            src={orderItem.product.image}
                                                            alt={orderItem.product.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <span className="text-gray-400 text-lg">🛍️</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-gray-900">{orderItem.product.name}</h4>
                                                    <p className="text-sm text-gray-600">Quantity: {orderItem.quantity}</p>
                                                    <p className="text-sm text-gray-600">LKR {orderItem.unitPrice} each</p>
                                                    <p className="text-xs text-gray-500">Category: {orderItem.product.category}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-gray-900">LKR {orderItem.totalPrice.toFixed(2)}</p>
                                                    {order.status.toLowerCase() === 'delivered' && (
                                                        <button
                                                            onClick={() => setShowReviewModal({ productId: orderItem.product.id, productName: orderItem.product.name })}
                                                            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 transition-colors text-sm mt-1"
                                                        >
                                                            <StarIcon className="h-3 w-3" />
                                                            <span>Review</span>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Order Summary */}
                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <div className="flex justify-between items-center">
                                            <div className="text-sm text-gray-600">
                                                <p>Total Items: {order.orderItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
                                                <p>Shipping Address: {order.shippingAddress}</p>
                                                {order.notes && <p>Notes: {order.notes}</p>}
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-gray-600">Subtotal: LKR {order.orderItems.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2)}</p>
                                                <p className="text-sm text-gray-600">Shipping: LKR 500.00</p>
                                                <p className="text-lg font-bold text-gray-900">Total: LKR {order.totalAmount.toFixed(2)}</p>
                                                <p className="text-xs text-gray-500">Payment: {order.paymentMethod}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Order Actions */}
                                    {order.status.toLowerCase() === 'delivered' && (
                                        <div className="mt-6 pt-6 border-t border-gray-200">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-4">
                                                    <button
                                                        onClick={() => setShowReviewModal({ productId: order.orderItems[0].product.id, productName: order.orderItems[0].product.name })}
                                                        className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                                                    >
                                                        <StarIcon className="h-4 w-4" />
                                                        <span>Write Review</span>
                                                    </button>
                                                    <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                                                        <ChatBubbleLeftIcon className="h-4 w-4" />
                                                        <span>Contact Support</span>
                                                    </button>
                                                </div>
                                                <button className="text-primary-600 hover:text-primary-700 transition-colors text-sm font-medium">
                                                    Reorder
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShoppingBagIcon className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
                        <p className="text-gray-600 mb-6">
                            {filter === 'all'
                                ? "You haven't placed any orders yet."
                                : `No ${filter} orders found.`
                            }
                        </p>
                        {filter === 'all' && (
                            <button
                                onClick={() => window.location.href = '/marketplace'}
                                className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                            >
                                Start Shopping
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Order Detail Modal */}
            {showOrderModal && selectedOrder && (
                <OrderDetailModal
                    order={selectedOrder}
                    onClose={() => setShowOrderModal(false)}
                    getStatusColor={getStatusColor}
                    getStatusIcon={getStatusIcon}
                />
            )}

            {/* Review Modal */}
            {showReviewModal && (
                <ReviewModal
                    productId={showReviewModal.productId}
                    productName={showReviewModal.productName}
                    onSave={handleAddReview}
                    onClose={() => setShowReviewModal(false)}
                />
            )}
        </div>
    );
};

// Order Detail Modal Component
const OrderDetailModal = ({ order, onClose, getStatusColor, getStatusIcon }) => {
    return (
        <div className="fixed inset-0 backdrop-blur-[2px] bg-white/20 flex items-center justify-center z-50 p-4">
            <div className="bg-white/95 backdrop-blur-[1px] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20">
                <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Order Details</h3>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    {/* Order Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-medium text-gray-900 mb-2">Order Information</h4>
                            <div className="space-y-2 text-sm">
                                <p><span className="text-gray-600">Order Number:</span> {order.id}</p>
                                <p><span className="text-gray-600">Order Date:</span> {new Date(order.orderDate).toLocaleDateString()}</p>
                                <p><span className="text-gray-600">Status:</span>
                                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </p>
                                <p><span className="text-gray-600">Payment Method:</span> {order.paymentMethod}</p>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-medium text-gray-900 mb-2">Shipping Address</h4>
                            <div className="text-sm text-gray-600">
                                <p>{order.shippingAddress}</p>
                                {order.notes && <p>Notes: {order.notes}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div>
                        <h4 className="font-medium text-gray-900 mb-4">Order Items</h4>
                        <div className="space-y-4">
                            {order.orderItems.map((orderItem, index) => (
                                <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                                        {orderItem.product.image ? (
                                            <img
                                                src={orderItem.product.image}
                                                alt={orderItem.product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <span className="text-gray-400 text-lg">🛍️</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="font-medium text-gray-900">{orderItem.product.name}</h5>
                                        <p className="text-sm text-gray-600">Quantity: {orderItem.quantity}</p>
                                        <p className="text-sm text-gray-600">LKR {orderItem.unitPrice} each</p>
                                        <p className="text-xs text-gray-500">Category: {orderItem.product.category}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-gray-900">LKR {orderItem.totalPrice.toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="border-t border-gray-200 pt-6">
                        <h4 className="font-medium text-gray-900 mb-4">Order Summary</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="text-gray-900">LKR {order.orderItems.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping</span>
                                <span className="text-gray-900">LKR 500.00</span>
                            </div>
                            <div className="flex justify-between border-t border-gray-200 pt-2">
                                <span className="font-medium text-gray-900">Total</span>
                                <span className="font-bold text-gray-900">LKR {order.totalAmount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Review Modal Component
const ReviewModal = ({ productId, productName, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        rating: 5,
        comment: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...formData, productId });
    };

    return (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/20 flex items-center justify-center z-50">
            <div className="bg-white/95 backdrop-blur-md rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl border border-white/20">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Write a Review</h3>
                <p className="text-sm text-gray-600 mb-4">Review for: {productName}</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                        <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, rating: star })}
                                    className="text-2xl"
                                >
                                    {star <= formData.rating ? (
                                        <StarIcon className="h-8 w-8 text-yellow-400 fill-current" />
                                    ) : (
                                        <StarIcon className="h-8 w-8 text-gray-300" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                        <textarea
                            value={formData.comment}
                            onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Share your experience with this product..."
                            required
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
                            Submit Review
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Orders; 