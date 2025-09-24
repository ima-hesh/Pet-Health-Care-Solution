import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import faqHeroImage from '../assets/8.jpg';
import {
    HeartIcon,
    ArrowRightIcon,
    ChevronDownIcon,
    ChevronUpIcon,
    ChatBubbleLeftRightIcon,
    ShieldCheckIcon,
    UserGroupIcon,
    GlobeAltIcon,
    QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';

const FAQ = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const faqs = [
        {
            id: 1,
            question: "How accurate is the AI health diagnostic feature?",
            answer: "Our AI diagnostic tool has been trained on extensive veterinary data and achieves 95% accuracy in identifying common pet health issues. However, it's designed to complement, not replace, professional veterinary care. Always consult with a veterinarian for serious health concerns.",
            category: "AI Features"
        },
        {
            id: 2,
            question: "Is PetHealth Platform free to use?",
            answer: "We offer both free and premium plans. The free plan includes basic health tracking, AI symptom checker, and access to our veterinarian directory. Premium plans unlock advanced features like detailed health analytics, priority support, and exclusive marketplace discounts.",
            category: "Pricing"
        },
        {
            id: 3,
            question: "How do I find a veterinarian in my area?",
            answer: "Our veterinarian locator uses your location to find qualified vets nearby. Each listing includes detailed profiles, ratings, specialties, and contact information. You can filter by distance, services offered, and user reviews to find the perfect match for your pet.",
            category: "Veterinarian Services"
        },
        {
            id: 4,
            question: "Can I track multiple pets on one account?",
            answer: "Absolutely! You can create individual profiles for all your pets on a single account. Each pet gets their own health records, vaccination schedules, medication reminders, and personalized recommendations based on their species, breed, and age.",
            category: "Account Management"
        },
        {
            id: 5,
            question: "How secure is my pet's health information?",
            answer: "We take data security seriously. All information is encrypted using industry-standard protocols, and we comply with veterinary data protection regulations. Your pet's health data is never shared with third parties without your explicit consent.",
            category: "Security & Privacy"
        },
        {
            id: 6,
            question: "What if I need emergency veterinary care?",
            answer: "While our platform provides valuable health insights, it's not a substitute for emergency care. In urgent situations, contact your nearest emergency veterinary clinic immediately. Our platform can help you locate emergency services in your area.",
            category: "Emergency Care"
        },
        {
            id: 7,
            question: "How do I set up health reminders for my pet?",
            answer: "Setting up reminders is easy! Go to your pet's profile, select 'Health Reminders', and add vaccination dates, medication schedules, grooming appointments, or any other important care tasks. You'll receive notifications via email, SMS, or push notifications.",
            category: "Health Reminders"
        },
        {
            id: 8,
            question: "Can I share my pet's health records with my veterinarian?",
            answer: "Yes! You can easily export and share your pet's health records, vaccination history, and care logs with your veterinarian. This helps ensure continuity of care and provides your vet with comprehensive information about your pet's health history.",
            category: "Health Records"
        },
        {
            id: 9,
            question: "What types of pets does the platform support?",
            answer: "PetHealth Platform supports dogs, cats, birds, rabbits, hamsters, guinea pigs, and many other common household pets. Each species has tailored health tracking features and recommendations specific to their needs.",
            category: "Pet Types"
        },
        {
            id: 10,
            question: "How do I get help if I'm having technical issues?",
            answer: "We offer multiple support channels: live chat support during business hours, email support with 24-hour response time, comprehensive help center with video tutorials, and community forums where you can connect with other pet parents.",
            category: "Support"
        }
    ];

    const categories = [...new Set(faqs.map(faq => faq.category))];

    const toggleFaq = (id) => {
        setOpenFaq(openFaq === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-2xl z-50 border-b border-slate-200/30 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
                            <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                                <HeartIcon className="h-7 w-7 text-white" />
                            </div>
                            <div>
                                <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">PetHealth</span>
                                <p className="text-xs text-slate-500 font-medium -mt-1">Platform</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-1">
                            <a href="/#features" className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group">
                                Features
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </a>
                            <a href="/#about" className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group">
                                About
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </a>
                            <a href="/#testimonials" className="px-4 py-2 text-slate-600 hover:text-purple-600 transition-all duration-300 font-medium rounded-lg hover:bg-purple-50 relative group">
                                Testimonials
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600 group-hover:w-3/4 transition-all duration-300"></div>
                            </a>
                            <Link
                                to="/faq"
                                className="px-4 py-2 text-purple-600 font-medium rounded-lg bg-purple-50 relative group"
                            >
                                FAQ
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-purple-500 to-violet-600"></div>
                            </Link>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">
                            <Link
                                to="/login"
                                className="hidden sm:block text-slate-700 hover:text-purple-600 transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-slate-100"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/register"
                                className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium transform hover:-translate-y-0.5 flex items-center space-x-2"
                            >
                                <span>Get Started</span>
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
                <div 
                    className="absolute inset-0 bg-cover bg-center opacity-10"
                    style={{ backgroundImage: `url(${faqHeroImage})` }}
                ></div>
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="mb-8">
                        <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <ChatBubbleLeftRightIcon className="h-4 w-4" />
                            <span>Help & Support</span>
                        </div>
                    </div>
                    <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                            Frequently Asked
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-purple-500 to-violet-600 bg-clip-text text-transparent">
                            Questions
                        </span>
                    </h1>
                                         <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto font-medium">
                         Find answers to common questions about PetHealth Platform. Can't find what you're looking for? 
                         Our support team is here to help.
                     </p>
                     
                     {/* Hero Illustration */}
                     <div className="flex justify-center mb-8">
                         <div className="relative">
                             <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center shadow-2xl">
                                 <QuestionMarkCircleIcon className="h-16 w-16 text-white" />
                             </div>
                             <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                 <span className="text-white text-xs font-bold">?</span>
                             </div>
                         </div>
                     </div>
                                         <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                         <div className="flex items-center justify-center space-x-2 text-slate-600">
                             <ShieldCheckIcon className="h-5 w-5 text-green-500" />
                             <span className="font-medium">95% Customer Satisfaction</span>
                         </div>
                         <div className="flex items-center justify-center space-x-2 text-slate-600">
                             <UserGroupIcon className="h-5 w-5 text-blue-500" />
                             <span className="font-medium">24/7 Support Available</span>
                         </div>
                     </div>
                     
                     {/* Back to Home Button */}
                     <div className="flex justify-center">
                         <Link
                             to="/"
                             className="inline-flex items-center space-x-2 bg-white text-slate-700 px-6 py-3 rounded-xl hover:bg-slate-50 transition-all duration-300 shadow-lg hover:shadow-xl font-medium border border-slate-200 hover:border-purple-300 hover:text-purple-600"
                         >
                             <ArrowRightIcon className="h-4 w-4 rotate-180" />
                             <span>Back to Home</span>
                         </Link>
                     </div>
                </div>
            </section>

                        {/* FAQ Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    
                    <div className="space-y-6">
                         {faqs.map((faq) => (
                             <div key={faq.id} className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                                                                   <button
                                      onClick={() => toggleFaq(faq.id)}
                                      className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-slate-100 transition-colors"
                                  >
                                      <div className="flex items-center space-x-4">
                                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center">
                                              <span className="text-white font-bold text-sm">{faq.id}</span>
                                          </div>
                                          <div>
                                              <h3 className="text-xl font-bold text-slate-800 mb-1">{faq.question}</h3>
                                              <span className="text-sm text-purple-600 font-medium bg-purple-100 px-3 py-1 rounded-full">
                                                  {faq.category}
                                              </span>
                                          </div>
                                      </div>
                                     {openFaq === faq.id ? (
                                         <ChevronUpIcon className="h-6 w-6 text-slate-600 flex-shrink-0" />
                                     ) : (
                                         <ChevronDownIcon className="h-6 w-6 text-slate-600 flex-shrink-0" />
                                     )}
                                 </button>
                                                                   {openFaq === faq.id && (
                                      <div className="px-8 pb-6">
                                          <div className="border-t border-slate-200 pt-6">
                                              <p className="text-slate-600 leading-relaxed text-lg">
                                                  {faq.answer}
                                              </p>
                                          </div>
                                      </div>
                                  )}
                             </div>
                         ))}
                     </div>

                    {/* Contact Support */}
                    <div className="mt-20 bg-gradient-to-r from-purple-50 to-violet-50 rounded-3xl p-12 text-center border border-purple-100">
                        <div className="max-w-2xl mx-auto">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <ChatBubbleLeftRightIcon className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 mb-4">
                                Still Need Help?
                            </h2>
                            <p className="text-slate-600 mb-8 text-lg">
                                Our support team is here to help you with any questions or concerns. 
                                We typically respond within 24 hours.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-8 py-4 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                                >
                                    <span>Contact Support</span>
                                    <ArrowRightIcon className="h-5 w-5" />
                                </Link>
                                <Link
                                    to="/"
                                    className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl hover:border-purple-300 hover:text-purple-600 transition-all duration-300 font-medium bg-white hover:bg-slate-50"
                                >
                                    Back to Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Main Footer Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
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
                                Revolutionizing pet care through technology and compassion. 
                                Your trusted partner for comprehensive pet health management.
                            </p>
                            <div className="flex space-x-4">
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                                    </svg>
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                    </svg>
                                </a>
                                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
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
                                Platform
                            </h3>
                            <ul className="space-y-4 text-slate-400">
                                <li>
                                    <a href="/#features" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a href="/#about" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <Link to="/faq" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        FAQ
                                    </Link>
                                </li>
                                <li>
                                    <a href="/#testimonials" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Testimonials
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Support Links */}
                        <div>
                            <h3 className="font-bold text-white mb-6 text-lg flex items-center">
                                <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                                    </svg>
                                </span>
                                Support
                            </h3>
                            <ul className="space-y-4 text-slate-400">
                                <li>
                                    <Link to="/faq" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Help Center
                                    </Link>
                                </li>
                                <li>
                                    <a href="mailto:support@pethealth.com" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Contact Us
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Terms of Service
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Quick Actions */}
                        <div>
                            <h3 className="font-bold text-white mb-6 text-lg flex items-center">
                                <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </span>
                                Quick Actions
                            </h3>
                            <ul className="space-y-4 text-slate-400">
                                <li>
                                    <Link to="/register" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Get Started
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/login" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Sign In
                                    </Link>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Download App
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors font-medium flex items-center group">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                                        Blog
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

            

                    {/* Bottom Footer */}
                    <div className="border-t border-slate-800 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                            <div className="text-slate-400 text-sm">
                                <p>&copy; 2024 PetHealth Platform. All rights reserved.</p>
                            </div>
                            <div className="flex space-x-6 text-sm text-slate-400">
                                <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
                                <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
                                <a href="#" className="hover:text-purple-400 transition-colors">Cookie Policy</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default FAQ;
