import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useCart } from '../context/CartContext';
import { ordersAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import {
    CheckIcon,
    TruckIcon,
    CreditCardIcon,
    ShieldCheckIcon
} from '@heroicons/react/24/outline';

const Checkout = () => {
    const { user, token } = useUser();
    const { cartItems, calculateSubtotal, calculateDiscount, calculateTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: user?.name?.split(' ')[0] || '',
        lastName: user?.name?.split(' ').slice(1).join(' ') || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        deliveryNotes: '',
        paymentMethod: 'COD',
        // Billing address fields
        billingAddress: '',
        billingCity: '',
        billingState: '',
        billingZipCode: '',
        useSameAddress: true
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const calculateShipping = () => {
        return calculateSubtotal() > 5000 ? 0 : 500;
    };

    const calculateTotalWithShipping = () => {
        return calculateTotal() + calculateShipping();
    };

    // Redirect to marketplace if cart is empty
    if (cartItems.length === 0) {
        return (
            <div className="max-w-2xl mx-auto text-center py-12">
                <div className="text-6xl mb-4">🛒</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-600 mb-6">
                    Add some items to your cart before proceeding to checkout.
                </p>
                <button
                    onClick={() => navigate('/app/marketplace')}
                    className="btn-primary"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Prepare shipping address
            const shippingAddress = `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`;

            // Prepare billing address
            const billingAddress = formData.useSameAddress
                ? shippingAddress
                : `${formData.billingAddress}, ${formData.billingCity}, ${formData.billingState} ${formData.billingZipCode}`;

            const orderData = {
                orderItems: cartItems.map(item => ({
                    product: { id: item.productId },
                    quantity: item.quantity,
                    unitPrice: item.price,
                    totalPrice: item.price * item.quantity
                })),
                totalAmount: calculateTotalWithShipping(),
                status: 'PENDING',
                shippingAddress: shippingAddress,
                billingAddress: billingAddress,
                paymentMethod: formData.paymentMethod,
                notes: formData.deliveryNotes
            };

            await ordersAPI.createOrder(orderData);
            clearCart(); // Clear the cart after successful order
            toast.success('Order placed successfully!');
            navigate('/app/orders');
        } catch (error) {
            toast.error('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
                <p className="text-gray-600">
                    Complete your purchase with secure Cash on Delivery
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Checkout Form */}
                <div className="space-y-6">
                    {/* Shipping Information */}
                    <div className="card">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <TruckIcon className="h-5 w-5 mr-2" />
                            Shipping Information
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="form-label">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="form-label">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="Street address"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="form-label">State</label>
                                    <input
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="form-label">ZIP Code</label>
                                    <input
                                        type="text"
                                        name="zipCode"
                                        value={formData.zipCode}
                                        onChange={handleChange}
                                        className="input-field"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="form-label">Delivery Notes (Optional)</label>
                                <textarea
                                    name="deliveryNotes"
                                    value={formData.deliveryNotes}
                                    onChange={handleChange}
                                    className="input-field"
                                    rows="3"
                                    placeholder="Special instructions for delivery..."
                                />
                            </div>

                            {/* Billing Address */}
                            <div className="card bg-gray-50">
                                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                                    <CreditCardIcon className="h-5 w-5 mr-2" />
                                    Billing Address
                                </h3>

                                <div className="mb-4">
                                    <label className="flex items-center space-x-3">
                                        <input
                                            type="checkbox"
                                            name="useSameAddress"
                                            checked={formData.useSameAddress}
                                            onChange={handleChange}
                                            className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                                        />
                                        <span className="text-sm font-medium text-gray-700">
                                            Use same address for billing
                                        </span>
                                    </label>
                                </div>

                                {!formData.useSameAddress && (
                                    <div className="space-y-4">
                                        <div>
                                            <label className="form-label">Billing Address</label>
                                            <input
                                                type="text"
                                                name="billingAddress"
                                                value={formData.billingAddress}
                                                onChange={handleChange}
                                                className="input-field"
                                                placeholder="Street address"
                                                required={!formData.useSameAddress}
                                            />
                                        </div>

                                        <div className="grid grid-cols-3 gap-4">
                                            <div>
                                                <label className="form-label">City</label>
                                                <input
                                                    type="text"
                                                    name="billingCity"
                                                    value={formData.billingCity}
                                                    onChange={handleChange}
                                                    className="input-field"
                                                    required={!formData.useSameAddress}
                                                />
                                            </div>
                                            <div>
                                                <label className="form-label">State</label>
                                                <input
                                                    type="text"
                                                    name="billingState"
                                                    value={formData.billingState}
                                                    onChange={handleChange}
                                                    className="input-field"
                                                    required={!formData.useSameAddress}
                                                />
                                            </div>
                                            <div>
                                                <label className="form-label">ZIP Code</label>
                                                <input
                                                    type="text"
                                                    name="billingZipCode"
                                                    value={formData.billingZipCode}
                                                    onChange={handleChange}
                                                    className="input-field"
                                                    required={!formData.useSameAddress}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Payment Method */}
                            <div className="card bg-gray-50">
                                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                                    <CreditCardIcon className="h-5 w-5 mr-2" />
                                    Payment Method
                                </h3>
                                <div className="space-y-3">
                                    <label className="flex items-center space-x-3">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="COD"
                                            checked={formData.paymentMethod === 'COD'}
                                            onChange={handleChange}
                                            className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                                        />
                                        <div>
                                            <span className="font-medium">Cash on Delivery</span>
                                            <p className="text-sm text-gray-600">Pay when you receive your order</p>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Security Notice */}
                            <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
                                <ShieldCheckIcon className="h-5 w-5 text-green-600 mt-0.5" />
                                <div>
                                    <h4 className="font-medium text-green-900">Secure Checkout</h4>
                                    <p className="text-sm text-green-700">
                                        Your information is protected with industry-standard encryption.
                                        We never store your payment details.
                                    </p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                    <div className="card sticky top-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>

                        {/* Order Items */}
                        <div className="space-y-3 mb-4">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex items-center space-x-3">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-12 h-12 object-cover rounded"
                                    />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium">LKR {(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Price Breakdown */}
                        <div className="border-t border-gray-200 pt-4 space-y-2">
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
                                <span className="font-medium">
                                    {calculateShipping() === 0 ? 'Free' : `LKR ${calculateShipping().toFixed(2)}`}
                                </span>
                            </div>

                            <div className="border-t border-gray-200 pt-2">
                                <div className="flex justify-between text-lg font-semibold">
                                    <span>Total</span>
                                    <span>LKR {calculateTotalWithShipping().toFixed(2)}</span>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">
                                    Pay on delivery
                                </p>
                            </div>
                        </div>

                        {/* Place Order Button */}
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="btn-primary w-full mt-6 py-3"
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                            ) : (
                                'Place Order'
                            )}
                        </button>
                    </div>

                    {/* Delivery Information */}
                    <div className="card">
                        <h3 className="font-semibold text-gray-900 mb-3">Delivery Information</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center space-x-2">
                                <CheckIcon className="h-4 w-4 text-green-600" />
                                <span>Free shipping on orders over LKR 5,000</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckIcon className="h-4 w-4 text-green-600" />
                                <span>Standard delivery: 3-5 business days</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckIcon className="h-4 w-4 text-green-600" />
                                <span>Cash on Delivery available</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckIcon className="h-4 w-4 text-green-600" />
                                <span>Order tracking provided</span>
                            </div>
                        </div>
                    </div>

                    {/* Return Policy */}
                    <div className="card">
                        <h3 className="font-semibold text-gray-900 mb-3">Return Policy</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <p>• 30-day return policy for unused items</p>
                            <p>• Free returns for defective products</p>
                            <p>• Contact customer service for returns</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout; 