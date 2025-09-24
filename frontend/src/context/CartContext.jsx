import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [addedItems, setAddedItems] = useState(new Set());

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('petHealthCart');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('petHealthCart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {
        const existingItem = cartItems.find(item => item.productId === product.id);

        if (existingItem) {
            // Update quantity if item already exists
            setCartItems(prev =>
                prev.map(item =>
                    item.productId === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            // Add new item to cart
            const cartItem = {
                id: Date.now(), // Simple ID generation
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
                stock: product.stockQuantity || 0,
                brand: product.brand,
                category: product.category,
                tags: product.tags
            };
            setCartItems(prev => [...prev, cartItem]);
        }

        // Mark item as added
        setAddedItems(prev => new Set([...prev, product.id]));

        // Remove added state after 2 seconds
        setTimeout(() => {
            setAddedItems(prev => {
                const newSet = new Set(prev);
                newSet.delete(product.id);
                return newSet;
            });
        }, 2000);
    };

    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;

        const item = cartItems.find(item => item.id === itemId);
        if (newQuantity > item.stock) {
            return false; // Return false to indicate error
        }

        setCartItems(prev =>
            prev.map(item =>
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            )
        );
        return true;
    };

    const removeItem = (itemId) => {
        setCartItems(prev => prev.filter(item => item.id !== itemId));
    };

    const clearCart = () => {
        setCartItems([]);
        setAddedItems(new Set());
    };

    const getCartItemCount = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };

    const calculateDiscount = () => {
        return cartItems.reduce((sum, item) => {
            const originalTotal = item.originalPrice * item.quantity;
            const currentTotal = item.price * item.quantity;
            return sum + (originalTotal - currentTotal);
        }, 0);
    };

    const calculateTotal = () => {
        return calculateSubtotal(); // Just return subtotal, shipping will be calculated separately
    };

    const isItemAdded = (productId) => {
        return addedItems.has(productId);
    };

    const value = {
        cartItems,
        addedItems,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        getCartItemCount,
        calculateSubtotal,
        calculateDiscount,
        calculateTotal,
        isItemAdded
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
