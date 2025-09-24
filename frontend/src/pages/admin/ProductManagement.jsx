import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { EyeIcon, PencilIcon, TrashIcon, PlusIcon, MagnifyingGlassIcon, CubeIcon, XCircleIcon, CheckCircleIcon, XMarkIcon, StarIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { apiService } from '../../utils/apiService';
import Modal from '../../components/Modal';
import ConfirmationModal from '../../components/ConfirmationModal';

function ProductManagement() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('ALL');
    const [imagePreview, setImagePreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [imageRemoved, setImageRemoved] = useState(false);
    const [actionLoading, setActionLoading] = useState({});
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
        description: '',
        price: '',
        category: '',
        brand: '',
        stockQuantity: '',
        tags: '',
        active: true,
        image: null
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await apiService.getAllProducts();
            setProducts(response || []);
        } catch (error) {
            console.error('Error fetching products:', error);
            toast.error('Failed to fetch products');
        } finally {
            setLoading(false);
        }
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
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                image: file
            }));
            setImageRemoved(false);

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setFormData(prev => ({
            ...prev,
            image: null
        }));
        setImagePreview(null);
        setImageRemoved(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price) {
            toast.error('Name and price are required');
            return;
        }

        setIsSubmitting(true);
        try {
            if (editingProduct) {
                // For updates, send all fields including existing image URL
                const updateData = {
                    id: editingProduct.id,
                    name: formData.name,
                    description: formData.description,
                    price: parseFloat(formData.price),
                    category: formData.category,
                    brand: formData.brand,
                    stockQuantity: parseInt(formData.stockQuantity) || 0,
                    tags: formData.tags,
                    active: formData.active,
                    image: formData.image ? null : editingProduct.image // Keep existing image if no new image
                };

                if (formData.image) {
                    // If new image is provided, first update the product data, then upload image
                    await apiService.updateProduct(editingProduct.id, updateData);

                    // Upload the new image
                    const imageFormData = new FormData();
                    imageFormData.append('file', formData.image);
                    await apiService.uploadProductImage(editingProduct.id, imageFormData);
                } else {
                    // If no new image, use regular update
                    await apiService.updateProduct(editingProduct.id, updateData);
                }
                toast.success('Product updated successfully');
            } else {
                // For creation, use FormData for image upload
                const submitData = new FormData();
                submitData.append('name', formData.name);
                submitData.append('description', formData.description);
                submitData.append('price', formData.price);
                submitData.append('category', formData.category);
                submitData.append('brand', formData.brand);
                submitData.append('stockQuantity', formData.stockQuantity);
                submitData.append('tags', formData.tags);
                submitData.append('active', formData.active);

                if (formData.image) {
                    submitData.append('file', formData.image);
                }

                await apiService.createProductWithImage(submitData);
                toast.success('Product created successfully');
            }
            setIsModalOpen(false);
            setEditingProduct(null);
            resetForm();
            fetchProducts();
        } catch (error) {
            toast.error(error.message || 'Failed to save product');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name || '',
            description: product.description || '',
            price: product.price?.toString() || '',
            category: product.category || '',
            brand: product.brand || '',
            stockQuantity: product.stockQuantity?.toString() || '',
            tags: product.tags || '',
            active: product.active !== false,
            image: null
        });
        setImagePreview(product.image || null);
        setImageRemoved(false);
        setIsModalOpen(true);
    };

    const handleCreate = () => {
        setEditingProduct(null);
        resetForm();
        setIsModalOpen(true);
    };

    const handleDelete = (productId) => {
        const product = products.find(p => p.id === productId);
        showConfirmation(
            'Delete Product',
            `Are you sure you want to delete "${product?.name || 'this product'}"? This action cannot be undone.`,
            'danger',
            'Delete Product',
            async () => {
                setActionLoading(prev => ({ ...prev, [`delete-${productId}`]: true }));
                try {
                    await apiService.deleteProduct(productId);
                    toast.success('Product deleted successfully');
                    fetchProducts();
                } catch (error) {
                    toast.error('Failed to delete product');
                } finally {
                    setActionLoading(prev => ({ ...prev, [`delete-${productId}`]: false }));
                    closeConfirmation();
                }
            }
        );
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            price: '',
            category: '',
            brand: '',
            stockQuantity: '',
            tags: '',
            active: true,
            image: null
        });
        setImagePreview(null);
        setImageRemoved(false);
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'ALL' || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const categories = [...new Set(products.map(product => product.category).filter(Boolean))];

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-LK', {
            style: 'currency',
            currency: 'LKR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }).format(amount);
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

    const getStatusColor = (active) => {
        return active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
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
                    <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
                    <p className="text-gray-600">Manage your product catalog</p>
                </div>
                <button
                    onClick={handleCreate}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                >
                    <PlusIcon className="h-5 w-5" />
                    <span>Add Product</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <CubeIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Products</p>
                            <p className="text-2xl font-bold text-gray-900">{products.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <CubeIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Active Products</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {products.filter(product => product.active !== false).length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-orange-100 rounded-lg">
                            <CubeIcon className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Categories</p>
                            <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <CubeIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Stock</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {products.reduce((sum, product) => sum + (product.stockQuantity || 0), 0)}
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
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="ALL">All Categories</option>
                            {categories.map(category => (
                                <option key={category} value={category}>{category}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>


            {/* Products List */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Products ({filteredProducts.length})</h3>
                </div>
                <div className="overflow-hidden">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                            {filteredProducts.map((product) => (
                                <div key={product.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                                    {/* Product Image */}
                                    <div className="relative h-48 overflow-hidden bg-gray-100">
                                        {product.image ? (
                                            <img
                                                src={getImageUrl(product.image)}
                                                alt={product.name}
                                                className="w-full h-full object-cover"
                                                crossOrigin="anonymous"
                                                loading="lazy"
                                                onError={(e) => {
                                                    console.error('Image failed to load:', product.image);
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                                onLoad={() => {
                                                    console.log('Image loaded successfully:', product.image);
                                                }}
                                            />
                                        ) : null}
                                        <div
                                            className={`w-full h-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center ${product.image ? 'hidden' : 'flex'}`}
                                        >
                                            <CubeIcon className="h-16 w-16 text-purple-400" />
                                        </div>

                                        {/* Status Badge */}
                                        <div className="absolute top-4 right-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${product.active
                                                ? 'bg-green-500 text-white'
                                                : 'bg-red-500 text-white'
                                                }`}>
                                                {product.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>

                                    </div>

                                    {/* Product Info */}
                                    <div className="p-6">
                                        {/* Category & Brand */}
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                                {product.category || 'Uncategorized'}
                                            </span>
                                            {product.brand && (
                                                <span className="text-xs text-gray-500 font-medium">{product.brand}</span>
                                            )}
                                        </div>

                                        {/* Product Name */}
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                                            {product.name}
                                        </h3>

                                        {/* Description */}
                                        {product.description && (
                                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                                {product.description}
                                            </p>
                                        )}

                                        {/* Price & Stock */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex flex-col">
                                                <span className="text-2xl font-bold text-green-600">
                                                    {formatCurrency(product.price)}
                                                </span>
                                                <span className="text-xs text-gray-500">Price</span>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <span className="text-lg font-semibold text-gray-900">
                                                    {product.stockQuantity || 0}
                                                </span>
                                                <span className="text-xs text-gray-500">in stock</span>
                                            </div>
                                        </div>

                                        {/* Tags */}
                                        {product.tags && (
                                            <div className="mb-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {product.tags.split(',').slice(0, 3).map((tag, index) => (
                                                        <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                                                            {tag.trim()}
                                                        </span>
                                                    ))}
                                                    {product.tags.split(',').length > 3 && (
                                                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                                                            +{product.tags.split(',').length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* Created Date */}
                                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                <span className="text-xs text-gray-500">Created</span>
                                            </div>
                                            <span className="text-xs text-gray-600 font-medium">
                                                {formatDate(product.createdAt)}
                                            </span>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex items-center justify-center space-x-3 pt-4 mt-4 border-t border-gray-100">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-200 font-medium text-sm"
                                                title="Edit product"
                                            >
                                                <PencilIcon className="h-4 w-4" />
                                                <span>Edit</span>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                disabled={actionLoading[`delete-${product.id}`]}
                                                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                                title="Delete product"
                                            >
                                                {actionLoading[`delete-${product.id}`] ? (
                                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                                ) : (
                                                    <TrashIcon className="h-4 w-4" />
                                                )}
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-6 py-12 text-center">
                            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                                <CubeIcon className="h-12 w-12 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                            <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
                            <button
                                onClick={handleCreate}
                                className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                <PlusIcon className="h-5 w-5 mr-2" />
                                Add Product
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingProduct ? 'Edit Product' : 'Create Product'}
                size="xl"
            >

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white"
                                placeholder="Enter product name"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                                Price (LKR) *
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                step="0.01"
                                min="0"
                                required
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/70 backdrop-blur-sm hover:bg-white/90 focus:bg-white"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Category
                            </label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Brand
                            </label>
                            <input
                                type="text"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Stock Quantity
                            </label>
                            <input
                                type="number"
                                name="stockQuantity"
                                value={formData.stockQuantity}
                                onChange={handleChange}
                                min="0"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tags
                            </label>
                            <input
                                type="text"
                                name="tags"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="tag1,tag2,tag3"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Product Image
                        </label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-gray-400 transition-colors">
                            <div className="space-y-1 text-center">
                                {(imagePreview || (editingProduct && editingProduct.image)) && !imageRemoved ? (
                                    <div className="relative">
                                        <img
                                            src={imagePreview || getImageUrl(editingProduct?.image)}
                                            alt="Preview"
                                            className="mx-auto h-32 w-32 object-cover rounded-lg"
                                            onError={(e) => {
                                                console.error('Modal image failed to load:', imagePreview || editingProduct?.image);
                                                e.target.style.display = 'none';
                                                e.target.nextSibling.style.display = 'flex';
                                            }}
                                        />
                                        <div className="hidden mx-auto h-32 w-32 bg-gray-100 rounded-lg items-center justify-center">
                                            <CubeIcon className="h-8 w-8 text-gray-400" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                        >
                                            <XCircleIcon className="h-4 w-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <div>
                                        <CubeIcon className="mx-auto h-12 w-12 text-gray-400" />
                                        <div className="flex text-sm text-gray-600">
                                            <label className="relative cursor-pointer bg-white rounded-md font-medium text-purple-600 hover:text-purple-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-purple-500">
                                                <span>Upload a file</span>
                                                <input
                                                    type="file"
                                                    className="sr-only"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                />
                                            </label>
                                            <p className="pl-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="active"
                            checked={formData.active}
                            onChange={handleChange}
                            className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-900">
                            Active product
                        </label>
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
                            <span>{editingProduct ? 'Update Product' : 'Create Product'}</span>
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

export default ProductManagement; 
