import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTranslation } from 'react-i18next';
import {
    HeartIcon,
    ShoppingCartIcon,
    Bars3Icon
} from '@heroicons/react/24/outline';

const PublicNavbar = () => {
    const { t } = useTranslation();
    const { getCartItemCount } = useCart();

    return (
        <nav className="bg-white/90 backdrop-blur-2xl border-b border-slate-200/30 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
                        <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                            <HeartIcon className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">PetHealth</span>
                            <p className="text-xs text-slate-500 font-medium -mt-1">Marketplace</p>
                        </div>
                    </Link>


                    {/* Action Buttons */}
                    <div className="flex items-center space-x-3">
                        <Link
                            to="/cart"
                            className="relative bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium flex items-center space-x-2"
                        >
                            <ShoppingCartIcon className="h-5 w-5" />
                            <span>{t('cart')}</span>
                            {getCartItemCount() > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                                    {getCartItemCount()}
                                </span>
                            )}
                        </Link>
                        <Link
                            to="/login"
                            className="text-slate-700 hover:text-purple-600 transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-slate-100"
                        >
                            {t('signIn')}
                        </Link>

                        {/* Mobile Menu Button */}
                        <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors">
                            <Bars3Icon className="h-6 w-6 text-slate-600" />
                        </button>
                    </div>
                </div>

            </div>
        </nav>
    );
};

export default PublicNavbar;
