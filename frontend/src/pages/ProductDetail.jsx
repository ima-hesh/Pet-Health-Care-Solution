import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { productsAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import {
    StarIcon,
    ShoppingCartIcon,
    ArrowLeftIcon,
    TruckIcon,
    ShieldCheckIcon,
    ChatBubbleLeftIcon,
    CheckIcon,
    ExclamationTriangleIcon,
    TagIcon,
    BuildingStorefrontIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarFilledIcon } from '@heroicons/react/24/solid';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart, isItemAdded } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [isAddingToCart, setIsAddingToCart] = useState(false);

    useEffect(() => {
        loadProductDetails();
    }, [id]);

    const loadProductDetails = async () => {
        try {
            setLoading(true);
            const productData = await productsAPI.getProductById(id);
            setProduct(productData);
        } catch (error) {
            toast.error('Failed to load product details');
            console.error('Error loading product details:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async () => {
        if (!product) return;

        setIsAddingToCart(true);
        try {
            // Add multiple items based on quantity
            for (let i = 0; i < quantity; i++) {
                addToCart(product);
            }
            toast.success(`${product.name} added to cart!`);
        } catch (error) {
            toast.error('Failed to add product to cart');
        } finally {
            setIsAddingToCart(false);
        }
    };

    const handleBuyNow = async () => {
        if (!product) return;

        try {
            // Add to cart and navigate to checkout
            for (let i = 0; i < quantity; i++) {
                addToCart(product);
            }
            navigate('/app/checkout');
        } catch (error) {
            toast.error('Failed to add product to cart');
        }
    };

    const getImageUrl = (imageUrl) => {
        if (!imageUrl) return null;
        return imageUrl.startsWith('http') ? imageUrl : `https://res.cloudinary.com/dxvoofujh/image/upload/${imageUrl}`;
    };

    const getStockStatus = () => {
        if (product.stockQuantity === 0) {
            return { text: 'Out of Stock', color: 'text-red-600', bg: 'bg-red-100' };
        } else if (product.stockQuantity < 10) {
            return { text: `Only ${product.stockQuantity} left`, color: 'text-orange-600', bg: 'bg-orange-100' };
        } else {
            return { text: 'In Stock', color: 'text-green-600', bg: 'bg-green-100' };
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading product details...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ExclamationTriangleIcon className="h-12 w-12 text-gray-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h2>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                        The product you're looking for doesn't exist or has been removed.
                    </p>
                    <button
                        onClick={() => navigate('/app/marketplace')}
                        className="bg-purple-600 text-white px-8 py-3 rounded-xl hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium"
                    >
                        Back to Marketplace
                    </button>
                </div>
            </div>
        );
    }

    const stockStatus = getStockStatus();
    const isInCart = isItemAdded(product.id);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-white/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <button
                        onClick={() => navigate('/app/marketplace')}
                        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
                    >
                        <ArrowLeftIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Marketplace</span>
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Image */}
                    <div className="space-y-6">
                        <div className="aspect-square bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
                            {product.image ? (
                                <img
                                    src={getImageUrl(product.image)}
                                    alt={product.name}
                                    className="w-full h-full object-contain p-8"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                            ) : null}
                            <div className={`w-full h-full flex items-center justify-center ${product.image ? 'hidden' : 'flex'}`}>
                                <div className="text-center">
                                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-4xl">📦</span>
                                    </div>
                                    <p className="text-gray-500">No image available</p>
                                </div>
                            </div>
                        </div>

                        {/* Product Tags */}
                        {product.tags && (
                            <div className="flex flex-wrap gap-2">
                                {product.tags.split(',').map((tag, index) => (
                                    <span
                                        key={index}
                                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800"
                                    >
                                        <TagIcon className="h-3 w-3 mr-1" />
                                        {tag.trim()}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8">
                        {/* Header */}
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                    {product.category}
                                </span>
                                {product.brand && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                                        <BuildingStorefrontIcon className="h-3 w-3 mr-1" />
                                        {product.brand}
                                    </span>
                                )}
                            </div>

                            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{product.name}</h1>

                            <div className="flex items-center space-x-4 mb-6">
                                <span className="text-4xl font-bold text-purple-600">LKR {product.price.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Stock Status */}
                        <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${stockStatus.color.replace('text-', 'bg-')}`}></div>
                            <span className={`text-sm font-medium ${stockStatus.color}`}>
                                {stockStatus.text}
                            </span>
                        </div>

                        {/* Description */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                            <p className="text-gray-700 leading-relaxed">{product.description}</p>
                        </div>

                        {/* Quantity Selector */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                            <label className="block text-sm font-medium text-gray-700 mb-3">Quantity</label>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-50"
                                        disabled={quantity <= 1}
                                    >
                                        -
                                    </button>
                                    <span className="px-6 py-3 border-x-2 border-gray-200 font-medium text-lg">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-50"
                                        disabled={quantity >= product.stockQuantity}
                                    >
                                        +
                                    </button>
                                </div>
                                <span className="text-sm text-gray-500">
                                    Max: {product.stockQuantity} available
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-4">
                            <div className="flex space-x-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={product.stockQuantity === 0 || isAddingToCart}
                                    className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl ${isInCart
                                        ? 'bg-green-600 text-white hover:bg-green-700'
                                        : 'bg-purple-600 text-white hover:bg-purple-700'
                                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    {isAddingToCart ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Adding...</span>
                                        </>
                                    ) : isInCart ? (
                                        <>
                                            <CheckIcon className="h-5 w-5" />
                                            <span>Added to Cart</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCartIcon className="h-5 w-5" />
                                            <span>Add to Cart</span>
                                        </>
                                    )}
                                </button>

                                <button
                                    onClick={handleBuyNow}
                                    disabled={product.stockQuantity === 0}
                                    className="flex-1 bg-gray-900 text-white py-4 px-6 rounded-xl font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Choose This Product?</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                        <TruckIcon className="h-5 w-5 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Free Shipping</p>
                                        <p className="text-sm text-gray-600">On orders over LKR 5,000</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                        <ShieldCheckIcon className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Secure Payment</p>
                                        <p className="text-sm text-gray-600">Your data is protected</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                        <ChatBubbleLeftIcon className="h-5 w-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">24/7 Support</p>
                                        <p className="text-sm text-gray-600">We're here to help</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default ProductDetail; 