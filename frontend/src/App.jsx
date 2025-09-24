import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import LanguageToggle from './components/LanguageToggle';
import './i18n';

// Layout Components
import MainLayout from './components/layout/MainLayout';
import AuthLayout from './components/layout/AuthLayout';
import ErrorBoundary from './components/ErrorBoundary';

// Admin components
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import ProductManagement from './pages/admin/ProductManagement';
import OrderManagement from './pages/admin/OrderManagement';
import PetManagement from './pages/admin/PetManagement';
import VeterinarianManagement from './pages/admin/VeterinarianManagement';
import TestComponent from './pages/admin/TestComponent';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Landing Page
import LandingPage from './pages/LandingPage';
import FAQ from './pages/FAQ';

// Public Pages
import PublicMarketplace from './pages/PublicMarketplace';
import PublicCart from './pages/PublicCart';

// Main Pages
import UserDashboard from './pages/Dashboard';
import PetProfiles from './pages/PetProfiles';
import PetDetail from './pages/PetDetail';
import VeterinarianLocator from './pages/VeterinarianLocator';
import AIChatbot from './pages/AIChatbot';
import Marketplace from './pages/Marketplace';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Reminders from './pages/Reminders';
import Profile from './pages/Profile';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Admin Route Component (redirects to dashboard if not admin)
const AdminRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if user is admin - allow access if email is admin@example.com or role is ADMIN
  const isAdmin = user && (user.role === 'ADMIN' || user.email === 'admin@example.com');

  if (!isAdmin) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return children;
};

// Public Route Component (redirects to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useUser();

  console.log('PublicRoute: State check', { isAuthenticated, loading, user: user?.email });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (isAuthenticated && user) {
    // Check if user is admin and redirect to admin dashboard
    const isAdmin = user && (user.role === 'ADMIN' || user.email === 'admin@example.com');

    if (isAdmin) {
      return <Navigate to="/admin" replace />;
    }
    // Regular users go to user dashboard
    return <Navigate to="/app/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10B981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#EF4444',
                    secondary: '#fff',
                  },
                },
              }}
            />

            <Routes>
              {/* Landing Page */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/faq" element={<FAQ />} />

              {/* Public Marketplace Routes */}
              <Route path="/marketplace" element={<PublicMarketplace />} />
              <Route path="/cart" element={<PublicCart />} />

              {/* Auth Routes */}
              <Route path="/login" element={
                <PublicRoute>
                  <AuthLayout>
                    <Login />
                  </AuthLayout>
                </PublicRoute>
              } />
              <Route path="/register" element={
                <PublicRoute>
                  <AuthLayout>
                    <Register />
                  </AuthLayout>
                </PublicRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }>
                <Route index element={<ErrorBoundary><AdminDashboard /></ErrorBoundary>} />
                <Route path="dashboard" element={<ErrorBoundary><AdminDashboard /></ErrorBoundary>} />
                <Route path="users" element={<ErrorBoundary><UserManagement /></ErrorBoundary>} />
                <Route path="products" element={<ErrorBoundary><ProductManagement /></ErrorBoundary>} />
                <Route path="pets" element={<ErrorBoundary><PetManagement /></ErrorBoundary>} />
                <Route path="veterinarians" element={<ErrorBoundary><VeterinarianManagement /></ErrorBoundary>} />
                <Route path="orders" element={<ErrorBoundary><OrderManagement /></ErrorBoundary>} />
                <Route path="test" element={<ErrorBoundary><TestComponent /></ErrorBoundary>} />
              </Route>

              {/* Protected Routes */}
              <Route path="/app" element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="/app/dashboard" replace />} />
                <Route path="dashboard" element={<UserDashboard />} />
                <Route path="pets" element={<PetProfiles />} />
                <Route path="pets/:id" element={<PetDetail />} />
                <Route path="veterinarians" element={<VeterinarianLocator />} />
                <Route path="ai-chatbot" element={<AIChatbot />} />
                <Route path="marketplace" element={<Marketplace />} />
                <Route path="marketplace/product/:id" element={<ProductDetail />} />
                <Route path="cart" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="orders" element={<Orders />} />
                <Route path="reminders" element={<Reminders />} />
                <Route path="profile" element={<Profile />} />
              </Route>

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {/* Floating Language Toggle */}
            <LanguageToggle />
          </div>
        </Router>
      </CartProvider>
    </UserProvider>
  );
}

export default App;