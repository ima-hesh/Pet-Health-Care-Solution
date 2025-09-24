import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import {
    TrashIcon,
    PlusIcon,
    MinusIcon,
    ShoppingBagIcon,
    ArrowLeftIcon
} from '@heroicons/react/24/outline';

const Cart = () => {
    const {
        cartItems,
        updateQuantity,
        removeItem,
        calculateSubtotal,
        calculateDiscount,
        calculateTotal
    } = useCart();

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleUpdateQuantity = (itemId, newQuantity) => {
        const success = updateQuantity(itemId, newQuantity);
        if (!success) {
            const item = cartItems.find(item => item.id === itemId);
            toast.error(`Only ${item.stock} items available in stock`);
        }
    };

    const handleRemoveItem = (itemId) => {
        removeItem(itemId);
        toast.success('Item removed from cart');
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            toast.error('Your cart is empty');
            return;
        }
        navigate('/app/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-2xl mx-auto text-center py-12">
                <ShoppingBagIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 mb-6">
                    Looks like you haven't added any items to your cart yet.
                </p>
                <Link to="/app/marketplace" className="btn-primary">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <Link to="/app/marketplace" className="text-gray-600 hover:text-gray-900">
                        <ArrowLeftIcon className="h-5 w-5" />
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
                </div>
                <span className="text-gray-600">
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id} className="card">
                            <div className="flex items-center space-x-4">
                                {/* Product Image */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded-lg"
                                />

                                {/* Product Details */}
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <span className="text-lg font-bold text-gray-900">
                                            LKR {item.price.toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        <p>Brand: {item.brand || 'N/A'}</p>
                                        <p>Category: {item.category}</p>
                                    </div>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex items-center space-x-2">
                                    <button
                                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                        disabled={item.quantity <= 1}
                                    >
                                        <MinusIcon className="h-4 w-4" />
                                    </button>
                                    <span className="w-12 text-center font-medium">{item.quantity}</span>
                                    <button
                                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                        disabled={item.quantity >= item.stock}
                                    >
                                        <PlusIcon className="h-4 w-4" />
                                    </button>
                                </div>

                                {/* Item Total */}
                                <div className="text-right">
                                    <p className="font-semibold text-gray-900">
                                        LKR {(item.price * item.quantity).toFixed(2)}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        LKR {item.price.toFixed(2)} each
                                    </p>
                                </div>

                                {/* Remove Button */}
                                <button
                                    onClick={() => handleRemoveItem(item.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="card sticky top-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">LKR {calculateSubtotal().toFixed(2)}</span>
                            </div>

                            {calculateDiscount() > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-green-600">Discount</span>
                                    <span className="text-green-600 font-medium">-LKR {calculateDiscount().toFixed(2)}</span>
                                </div>
                            )}

                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Shipping</span>
                                <span className="font-medium">LKR 500.00</span>
                            </div>

                            <div className="border-t border-gray-200 pt-3">
                                <div className="flex justify-between text-lg font-semibold">
                                    <span>Total</span>
                                    <span>LKR {calculateTotal().toFixed(2)}</span>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">
                                    Cash on Delivery
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={loading}
                            className="btn-primary w-full mt-6 py-3"
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                            ) : (
                                'Proceed to Checkout'
                            )}
                        </button>

                        <div className="mt-4 text-center">
                            <Link to="/app/marketplace" className="text-sm text-primary-600 hover:text-primary-500">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>

                    {/* Shipping Info */}
                    <div className="card mt-4">
                        <h3 className="font-semibold text-gray-900 mb-3">Shipping Information</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <p>• Free shipping on orders over $50</p>
                            <p>• Standard delivery: 3-5 business days</p>
                            <p>• Cash on Delivery available</p>
                            <p>• Secure payment processing</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart; 