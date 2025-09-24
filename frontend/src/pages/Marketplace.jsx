import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { productsAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import {
    MagnifyingGlassIcon,
    FunnelIcon,
    ShoppingCartIcon,
    StarIcon,
    CheckIcon
} from '@heroicons/react/24/outline';

const Marketplace = () => {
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
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Pet Supply Marketplace</h1>
                <p className="text-gray-600">
                    Quality products for your beloved pets
                </p>
            </div>

            {/* Search and Filters */}
            <div className="card">
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1">
                        <div className="relative">
                            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field pl-10"
                            />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="lg:w-48">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="input-field"
                        >
                            <option value="">All Categories</option>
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
                            className="input-field"
                        >
                            <option value="name">Sort by Name</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Sort by Rating</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Results Count */}
            <div className="flex justify-between items-center">
                <p className="text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                </p>
                <Link to="/app/cart" className="btn-primary flex items-center">
                    <ShoppingCartIcon className="h-5 w-5 mr-2" />
                    View Cart ({getCartItemCount()})
                </Link>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="card group hover:shadow-lg transition-shadow">
                            {/* Product Image */}
                            <div className="relative mb-4">
                                {product.image ? (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-48 object-cover rounded-lg"
                                    />
                                ) : (
                                    <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                                        <span className="text-gray-400 text-4xl">📦</span>
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="space-y-2">
                                <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                                    <Link to={`/app/marketplace/product/${product.id}`}>
                                        {product.name}
                                    </Link>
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
                                        className={`flex-1 text-sm py-2 px-4 rounded-lg font-medium transition-all duration-300 ${isItemAdded(product.id)
                                            ? 'bg-green-500 text-white cursor-not-allowed'
                                            : product.stockQuantity > 0
                                                ? 'btn-primary'
                                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            }`}
                                    >
                                        {isItemAdded(product.id) ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                <CheckIcon className="h-4 w-4" />
                                                <span>Added to Cart</span>
                                            </div>
                                        ) : product.stockQuantity > 0 ? (
                                            'Add to Cart'
                                        ) : (
                                            'Out of Stock'
                                        )}
                                    </button>
                                    <Link
                                        to={`/app/marketplace/product/${product.id}`}
                                        className="btn-outline text-sm py-2 px-3"
                                    >
                                        View
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <ShoppingCartIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                    <p className="text-gray-500">
                        Try adjusting your search or filter criteria
                    </p>
                </div>
            )}

            {/* Categories Section */}
            <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Shop by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category === selectedCategory ? '' : category)}
                            className={`p-4 rounded-lg border-2 transition-colors ${selectedCategory === category
                                ? 'border-primary-500 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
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
    );
};

export default Marketplace; 