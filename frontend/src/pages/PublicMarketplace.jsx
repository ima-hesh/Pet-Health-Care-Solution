import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { productsAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import PublicNavbar from '../components/PublicNavbar';
import {
    MagnifyingGlassIcon,
    FunnelIcon,
    ShoppingCartIcon,
    StarIcon,
    CheckIcon
} from '@heroicons/react/24/outline';

const PublicMarketplace = () => {
    const { t } = useTranslation();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const { addToCart, getCartItemCount, isItemAdded } = useCart();

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [products, searchTerm, selectedCategory, sortBy]);

    const fetchProducts = async () => {
        try {
            const [productsData, categoriesData] = await Promise.all([
                productsAPI.getAllProducts(),
                productsAPI.getCategories()
            ]);
            setProducts(productsData);
            setCategories(categoriesData);
        } catch (error) {
            toast.error('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const filterProducts = () => {
        let filtered = [...products];

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory) {
            filtered = filtered.filter(product => product.category === selectedCategory);
        }

        // Sort products
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'rating':
                    return b.rating - a.rating;
                case 'name':
                default:
                    return a.name.localeCompare(b.name);
            }
        });

        setFilteredProducts(filtered);
    };

    const handleAddToCart = (product) => {
        addToCart(product);
        toast.success(`${product.name} added to cart!`);
    };


    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Navigation */}
            <PublicNavbar />

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('petSupplyMarketplace')}</h1>
                    <p className="text-gray-600">
                        {t('qualityProducts')}
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1">
                            <div className="relative">
                                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder={t('searchProducts')}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                                />
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="lg:w-48">
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                            >
                                <option value="">{t('allCategories')}</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort */}
                        <div className="lg:w-48">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                            >
                                <option value="name">{t('sortByName')}</option>
                                <option value="price-low">{t('sortByPriceLow')}</option>
                                <option value="price-high">{t('sortByPriceHigh')}</option>
                                <option value="rating">{t('sortByRating')}</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="flex justify-between items-center">
                    <p className="text-gray-600">
                        {t('showingResults', { count: filteredProducts.length, total: products.length })}
                    </p>
                    <Link to="/cart" className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium flex items-center space-x-2">
                        <ShoppingCartIcon className="h-5 w-5" />
                        <span>{t('viewCart')} ({getCartItemCount()})</span>
                    </Link>
                </div>

                {/* Products Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                                {/* Product Image */}
                                <div className="relative mb-4">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-48 object-cover rounded-xl"
                                        />
                                    ) : (
                                        <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center">
                                            <span className="text-gray-400 text-4xl">📦</span>
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="space-y-2">
                                    <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                                        {product.name}
                                    </h3>

                                    <p className="text-sm text-gray-600 line-clamp-2">
                                        {product.description}
                                    </p>

                                    {/* Category Badge */}
                                    <div className="flex items-center space-x-2">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                            {product.category}
                                        </span>
                                        {product.brand && (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                {product.brand}
                                            </span>
                                        )}
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center space-x-2">
                                        <span className="text-lg font-bold text-gray-900">
                                            LKR {product.price.toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Tags */}
                                    {product.tags && (
                                        <div className="flex flex-wrap gap-1">
                                            {product.tags.split(',').map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                                                >
                                                    {tag.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Stock Status */}
                                    <div className="text-xs text-gray-500 space-y-1">
                                        {product.stockQuantity < 10 && product.stockQuantity > 0 && (
                                            <p className="text-orange-600 font-medium">
                                                Only {product.stockQuantity} left in stock!
                                            </p>
                                        )}
                                        {product.stockQuantity === 0 && (
                                            <p className="text-red-600 font-medium">
                                                Out of Stock
                                            </p>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex space-x-2 pt-2">
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            disabled={product.stockQuantity === 0 || isItemAdded(product.id)}
                                            className={`flex-1 text-sm py-2 px-4 rounded-xl font-medium transition-all duration-300 ${isItemAdded(product.id)
                                                ? 'bg-green-500 text-white cursor-not-allowed'
                                                : product.stockQuantity > 0
                                                    ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white hover:from-purple-600 hover:to-violet-700 shadow-lg hover:shadow-xl'
                                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                }`}
                                        >
                                            {isItemAdded(product.id) ? (
                                                <div className="flex items-center justify-center space-x-2">
                                                    <CheckIcon className="h-4 w-4" />
                                                    <span>{t('addedToCart')}</span>
                                                </div>
                                            ) : product.stockQuantity > 0 ? (
                                                t('addToCart')
                                            ) : (
                                                t('outOfStock')
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <ShoppingCartIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">{t('noProductsFound')}</h3>
                        <p className="text-gray-500">
                            {t('tryAdjustingSearch')}
                        </p>
                    </div>
                )}

                {/* Categories Section */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('shopByCategory')}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category === selectedCategory ? '' : category)}
                                className={`p-4 rounded-xl border-2 transition-all duration-300 ${selectedCategory === category
                                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="text-center">
                                    <div className="text-2xl mb-2">
                                        {category === 'Food' ? '🍽️' :
                                            category === 'Toys' ? '🎾' :
                                                category === 'Health' ? '💊' : '🛍️'}
                                    </div>
                                    <p className="font-medium">{category}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PublicMarketplace;
