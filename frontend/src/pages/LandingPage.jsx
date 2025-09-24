import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import heroImage from '../assets/1.jpg';
import reminderImage from '../assets/3.jpg';
import reminderImage2 from '../assets/2.jpg';
import marketplaceImage from '../assets/5.jpg';
import aiDiagnosticsImage from '../assets/4.jpg';
import aboutImage1 from '../assets/6.jpg';
import aboutImage2 from '../assets/7.jpg';
import {
    HeartIcon,
    ShieldCheckIcon,
    ChatBubbleLeftRightIcon,
    MapPinIcon,
    ShoppingBagIcon,
    BellIcon,
    CalendarIcon,
    StarIcon,
    ArrowRightIcon,
    CheckIcon,
    UserGroupIcon,
    GlobeAltIcon,
    DevicePhoneMobileIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarFilledIcon } from '@heroicons/react/24/solid';

const LandingPage = () => {
    const { t } = useTranslation();
    const [currentFeature, setCurrentFeature] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);

        // Auto-rotate features
        const interval = setInterval(() => {
            setCurrentFeature((prev) => (prev + 1) % features.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const features = [
        {
            icon: HeartIcon,
            title: t('aiDiagnostics'),
            description: t('aiDiagnosticsDesc'),
            image: aiDiagnosticsImage,
            color: "from-purple-500 to-violet-600"
        },
        {
            icon: MapPinIcon,
            title: t('findVets'),
            description: t('findVetsDesc'),
            image: reminderImage,
            color: "from-blue-600 to-indigo-700"
        },
        {
            icon: BellIcon,
            title: t('smartReminders'),
            description: t('smartRemindersDesc'),
            image: reminderImage2,
            color: "from-emerald-500 to-teal-600"
        },
        {
            icon: ShoppingBagIcon,
            title: t('premiumMarketplace'),
            description: t('premiumMarketplaceDesc'),
            image: marketplaceImage,
            color: "from-violet-500 to-purple-600"
        }
    ];

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Dog Owner",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            content: "PetHealth Platform has been a game-changer for my Golden Retriever's health. The AI symptom checker helped me identify an issue early, and the vet locator found us the perfect specialist.",
            rating: 5
        },
        {
            name: "Michael Chen",
            role: "Cat Owner",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            content: "The smart reminders feature is incredible! I never forget my cat's vaccinations or medications anymore. The platform is so intuitive and user-friendly.",
            rating: 5
        },
        {
            name: "Emily Rodriguez",
            role: "Multi-Pet Owner",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            content: "Managing multiple pets used to be overwhelming. Now with PetHealth Platform, I can track all their health records and care schedules in one place.",
            rating: 5
        }
    ];

    const stats = [
        {
            number: "AI",
            label: t('aiPoweredDiagnostics'),
            icon: "🤖",
            color: "from-blue-500 to-cyan-600"
        },
        {
            number: "VET",
            label: t('expertVetNetwork'),
            icon: "👨‍⚕️",
            color: "from-emerald-500 to-teal-600"
        },
        {
            number: "SMART",
            label: t('smartReminders'),
            icon: "🔔",
            color: "from-amber-500 to-orange-600"
        },
        {
            number: "24/7",
            label: t('roundTheClockSupport'),
            icon: "⏰",
            color: "from-purple-500 to-violet-600"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-2xl z-50 border-b border-slate-200/30 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex items-center space-x-3 group cursor-pointer">
                            <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                                <HeartIcon className="h-7 w-7 text-white" />
                            </div>
                            <div>
                                <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">PetHealth</span>
                                <p className="text-xs text-slate-500 font-medium -mt-1">Platform</p>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-1">
                            <a href="#features" className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group">
                                {t('features')}
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </a>
                            <Link
                                to="/marketplace"
                                className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group"
                            >
                                {t('marketplace')}
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </Link>
                            <a href="#about" className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group">
                                {t('about')}
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </a>
                            <a href="#testimonials" className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group">
                                {t('testimonials')}
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </a>
                            <Link
                                to="/faq"
                                className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group"
                            >
                                {t('faq')}
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </Link>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">
                            <Link
                                to="/login"
                                className="hidden sm:block text-slate-700 hover:text-purple-600 transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-slate-100"
                            >
                                {t('signIn')}
                            </Link>
                            <Link
                                to="/register"
                                className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium transform hover:-translate-y-0.5 flex items-center space-x-2"
                            >
                                <span>{t('getStarted')}</span>
                                <ArrowRightIcon className="h-4 w-4" />
                            </Link>

                            {/* Mobile Menu Button */}
                            <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors">
                                <svg className="h-6 w-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-purple-50/50"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h1 className="text-3xl lg:text-5xl font-bold mb-8 leading-tight">
                                <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent text-3xl lg:text-5xl">
                                    {t('heroTitle').split(',')[0]},
                                </span>
                                <br />
                                <span className="bg-gradient-to-r from-purple-500 to-violet-600 bg-clip-text text-transparent text-4xl lg:text-6xl">
                                    {t('heroTitle').split(',')[1]}
                                </span>
                            </h1>
                            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                                {t('heroSubtitle')}
                            </p>
                            <div className="flex justify-start">
                                <Link
                                    to="/register"
                                    className="group bg-gradient-to-r from-purple-500 to-violet-600 text-white px-10 py-4 rounded-2xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 text-lg font-semibold flex items-center justify-center shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                                >
                                    {t('getStartedBtn')}
                                    <ArrowRightIcon className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-violet-600/20 rounded-3xl blur-3xl"></div>
                                <img
                                    src={heroImage}
                                    alt="Happy pet with owner"
                                    className="relative rounded-3xl shadow-2xl w-full h-auto max-w-2xl mx-auto object-cover aspect-[4/3]"
                                />
                                <div className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-14 h-14 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                                            <CheckIcon className="h-7 w-7 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">Health Check</p>
                                            <p className="text-sm text-slate-600 font-medium">All systems normal</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-white/60 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center group">
                                <div className="text-5xl font-bold bg-gradient-to-r from-purple-500 to-violet-600 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                                    {stat.number}
                                </div>
                                <div className="text-slate-600 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6 leading-tight py-2">
                            {t('everythingYourPetNeeds')}
                        </h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto font-medium">
                            {t('comprehensivePetCare')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className={`p-8 rounded-2xl transition-all duration-500 cursor-pointer border-2 ${currentFeature === index
                                        ? 'bg-white shadow-2xl scale-105 border-purple-200'
                                        : 'bg-white/50 hover:bg-white/80 border-transparent hover:border-purple-100'
                                        }`}
                                    onClick={() => setCurrentFeature(index)}
                                >
                                    <div className="flex items-start space-x-6">
                                        <div className={`p-4 rounded-2xl bg-gradient-to-r ${feature.color} shadow-lg`}>
                                            <feature.icon className="h-7 w-7 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-slate-800 mb-3">
                                                {feature.title}
                                            </h3>
                                            <p className="text-slate-600 leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-violet-600/10 rounded-3xl blur-3xl"></div>
                            <img
                                src={features[currentFeature].image}
                                alt={features[currentFeature].title}
                                className="relative rounded-3xl shadow-2xl transition-all duration-500"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-8">
                                {t('aboutPetHealthPlatform')}
                            </h2>
                            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium">
                                {t('aboutDescription')}
                            </p>
                            <div className="space-y-5">
                                <div className="flex items-center space-x-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                                        <CheckIcon className="h-4 w-4 text-white" />
                                    </div>
                                    <span className="text-slate-700 font-medium">{t('aiPoweredHealthDiagnostics')}</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                                        <CheckIcon className="h-4 w-4 text-white" />
                                    </div>
                                    <span className="text-slate-700 font-medium">{t('expertVeterinarianNetwork')}</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                                        <CheckIcon className="h-4 w-4 text-white" />
                                    </div>
                                    <span className="text-slate-700 font-medium">{t('smartHealthMonitoring')}</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                                        <CheckIcon className="h-4 w-4 text-white" />
                                    </div>
                                    <span className="text-slate-700 font-medium">{t('premiumPetMarketplace')}</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <img
                                src={aboutImage1}
                                alt="Pet care"
                                className="rounded-2xl shadow-xl"
                            />
                            <img
                                src={aboutImage2}
                                alt="Veterinary care"
                                className="rounded-2xl shadow-xl mt-12"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
                            {t('whatPetParentsSay')}
                        </h2>
                        <p className="text-xl text-slate-600 font-medium">
                            Join pet owners who trust PetHealth Platform
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                                <div className="flex items-center mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <StarFilledIcon key={i} className="h-6 w-6 text-amber-400" />
                                    ))}
                                </div>
                                <p className="text-slate-600 mb-8 italic text-lg leading-relaxed">"{testimonial.content}"</p>
                                <div className="flex items-center space-x-4">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="w-14 h-14 rounded-2xl shadow-lg"
                                    />
                                    <div>
                                        <p className="font-bold text-slate-800">{testimonial.name}</p>
                                        <p className="text-sm text-slate-600 font-medium">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-violet-600/10"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-bold text-white mb-6">
                        {t('readyToGiveBestCare')}
                    </h1>
                    <p className="text-xl text-slate-200 mb-10 max-w-3xl mx-auto font-medium">
                        {t('joinThousandsPetParents')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link
                            to="/register"
                            className="group bg-gradient-to-r from-purple-500 to-violet-600 text-white px-12 py-5 rounded-2xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 text-xl font-semibold shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                        >
                            {t('getStarted')}
                            <ArrowRightIcon className="inline ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/login"
                            className="group border-2 border-slate-300 text-slate-200 px-12 py-5 rounded-2xl hover:border-purple-400 hover:text-purple-300 transition-all duration-300 text-xl font-semibold bg-white/5 backdrop-blur-sm hover:bg-white/10"
                        >
                            {t('signIn')}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Main Footer Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                        {/* Company Info */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl shadow-lg">
                                    <HeartIcon className="h-7 w-7 text-white" />
                                </div>
                                <div>
                                    <span className="text-2xl font-bold text-white">PetHealth</span>
                                    <p className="text-xs text-slate-400 -mt-1">Platform</p>
                                </div>
                            </div>
                            <p className="text-slate-400 leading-relaxed mb-6">
                                {t('revolutionizingPetCare')}
                            </p>
                            <div className="flex space-x-4">
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                    </svg>
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Platform Links */}
                        <div>
                            <h3 className="font-bold text-white mb-6 text-lg flex items-center">
                                <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                {t('platform')}
                            </h3>
                            <ul className="space-y-4 text-slate-400">
                                <li>
                                    <a href="#features" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        {t('features')}
                                    </a>
                                </li>
                                <li>
                                    <a href="#about" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        {t('aboutUs')}
                                    </a>
                                </li>
                                <li>
                                    <Link to="/faq" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        {t('faq')}
                                    </Link>
                                </li>
                                <li>
                                    <a href="#testimonials" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        {t('testimonials')}
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>

                    {/* Bottom Footer */}
                    <div className="border-t border-slate-800 pt-8">
                        <div className="text-center">
                            <div className="text-slate-400 text-sm">
                                <p>&copy; 2025 PetHealth Platform. All rights reserved.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage; 