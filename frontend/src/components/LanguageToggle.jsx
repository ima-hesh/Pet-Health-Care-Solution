import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { LanguageIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const LanguageToggle = () => {
    const { i18n } = useTranslation();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    // Only show on landing page and public marketplace
    const shouldShow = location.pathname === '/' || location.pathname === '/marketplace';

    if (!shouldShow) {
        return null;
    }

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'si' : 'en';
        i18n.changeLanguage(newLang);
        setIsOpen(false);
    };

    const getLanguageFlag = (lang) => {
        return lang === 'en' ? '🇺🇸' : '🇱🇰';
    };

    const getLanguageName = (lang) => {
        return lang === 'en' ? 'English' : 'සිංහල';
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Language Toggle Button */}
            <button
                onClick={toggleLanguage}
                className="group relative bg-white/95 backdrop-blur-xl border-2 border-purple-200 text-gray-800 p-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:border-purple-400"
                title={`Switch to ${i18n.language === 'en' ? 'Sinhala' : 'English'}`}
            >
                <div className="flex items-center space-x-3">
                    {/* Current Language Flag */}
                    <div className="relative">
                        <span className="text-3xl drop-shadow-sm">
                            {getLanguageFlag(i18n.language)}
                        </span>
                        {/* Small indicator for target language */}
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-xs text-white font-bold">
                                {getLanguageFlag(i18n.language === 'en' ? 'si' : 'en')}
                            </span>
                        </div>
                    </div>

                    <div className="text-left">
                        <p className="text-sm font-semibold text-gray-800">
                            {getLanguageName(i18n.language)}
                        </p>
                        <p className="text-xs text-gray-500">
                            Switch to {getLanguageName(i18n.language === 'en' ? 'si' : 'en')}
                        </p>
                    </div>
                </div>

                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

                {/* Pulse effect */}
                <div className="absolute inset-0 rounded-2xl bg-purple-500 opacity-0 group-hover:opacity-10 group-hover:animate-pulse"></div>
            </button>

            {/* Floating particles effect */}
            <div className="absolute -top-2 -right-2 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-300"></div>
            <div className="absolute -top-1 -left-1 w-1 h-1 bg-violet-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-100"></div>
        </div>
    );
};

export default LanguageToggle;
