import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import PublicNavbar from '../components/PublicNavbar';
import {
    TrashIcon,
    PlusIcon,
    MinusIcon,
    ShoppingBagIcon,
    ArrowLeftIcon,
    CheckIcon
} from '@heroicons/react/24/outline';

const PublicCart = () => {
    const {
        cartItems,
        updateQuantity,
        removeItem,
        getCartItemCount,
        calculateSubtotal,
        calculateDiscount,
        calculateTotal
    } = useCart();

    const [loading, setLoading] = useState(false);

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


    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
                {/* Navigation */}
                <PublicNavbar />

                {/* Empty Cart */}
                <div className="max-w-2xl mx-auto text-center py-12">
                    <ShoppingBagIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                    <p className="text-gray-600 mb-6">
                        Looks like you haven't added any items to your cart yet.
                    </p>
                    <Link to="/marketplace" className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-8 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Navigation */}
            <PublicNavbar />

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Link to="/marketplace" className="text-gray-600 hover:text-gray-900">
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
                            <div key={item.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
                                <div className="flex items-center space-x-4">
                                    {/* Product Image */}
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-20 h-20 object-cover rounded-xl"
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
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 sticky top-6">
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


                            <div className="mt-4 text-center">
                                <Link to="/marketplace" className="text-sm text-purple-600 hover:text-purple-500">
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Login Prompt */}
                        <div className="bg-blue-50/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-blue-200/20 mt-4">
                            <div className="flex items-start space-x-3">
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                                    <CheckIcon className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-blue-900 mb-2">Sign in to checkout</h3>
                                    <p className="text-sm text-blue-700 mb-3">
                                        Create an account or sign in to complete your purchase and track your orders.
                                    </p>
                                    <div className="flex space-x-2">
                                        <Link
                                            to="/login"
                                            className="text-sm bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium"
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            to="/register"
                                            className="text-sm bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium border border-blue-200"
                                        >
                                            Create Account
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mt-4">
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
        </div>
    );
};

export default PublicCart;
