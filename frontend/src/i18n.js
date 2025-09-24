import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: {
                    // Navigation
                    home: 'Home',
                    marketplace: 'Marketplace',
                    cart: 'Cart',
                    signIn: 'Sign In',
                    getStarted: 'Get Started',
                    features: 'Features',
                    about: 'About',
                    testimonials: 'Testimonials',
                    faq: 'FAQ',

                    // Landing Page
                    heroTitle: 'Your Pet\'s Health, Our Priority',
                    heroSubtitle: 'AI-powered pet health platform that provides comprehensive care solutions, expert veterinary connections, and smart health monitoring for your beloved companions.',
                    getStartedBtn: 'Get Started',
                    watchDemo: 'Watch Demo',
                    everythingYourPetNeeds: 'Everything Your Pet Needs',
                    comprehensivePetCare: 'Comprehensive pet care platform with AI-powered diagnostics, expert veterinary connections, and smart health monitoring tools.',
                    aboutPetHealthPlatform: 'About PetHealth Platform',
                    aboutDescription: 'We\'re passionate about revolutionizing pet care through technology. Our platform combines the power of artificial intelligence with expert veterinary knowledge to provide the best possible care for your beloved pets.',
                    aiPoweredHealthDiagnostics: 'AI-powered health diagnostics',
                    expertVeterinarianNetwork: 'Expert veterinarian network',
                    smartHealthMonitoring: 'Smart health monitoring',
                    premiumPetMarketplace: 'Premium pet marketplace',
                    whatPetParentsSay: 'What Pet Parents Say',
                    joinThousandsSatisfied: 'Join pet owners who trust PetHealth Platform',
                    readyToGiveBestCare: 'Ready to Give Your Pet the Best Care?',
                    joinThousandsPetParents: 'Join thousands of pet parents who trust PetHealth Platform for their pet\'s health and well-being.',
                    revolutionizingPetCare: 'Revolutionizing pet care through technology and compassion. Your trusted partner for comprehensive pet health management.',
                    platform: 'Platform',
                    aboutUs: 'About Us',

                    // Stats
                    happyPetParents: 'Happy Pet Parents',
                    expertVeterinarians: 'Expert Veterinarians',
                    accuracyRate: 'Accuracy Rate',
                    aiSupport: 'AI Support',
                    aiPoweredDiagnostics: 'AI-Powered Diagnostics',
                    expertVetNetwork: 'Expert Vet Network',
                    smartReminders: 'Smart Reminders',
                    roundTheClockSupport: '24/7 Support',

                    // Features
                    aiDiagnostics: 'AI-Powered Health Diagnostics',
                    aiDiagnosticsDesc: 'Get instant health insights with our advanced AI symptom checker. Monitor your pet\'s health patterns and get personalized recommendations.',
                    findVets: 'Find Expert Veterinarians',
                    findVetsDesc: 'Locate qualified veterinarians in your area with detailed profiles and ratings. Get the best care for your pet.',
                    smartReminders: 'Smart Health Reminders',
                    smartRemindersDesc: 'Never miss important pet care tasks. Get timely reminders for vaccinations, medications, and grooming sessions.',
                    premiumMarketplace: 'Premium Pet Marketplace',
                    premiumMarketplaceDesc: 'Shop for high-quality pet supplies, food, toys, and health products. Get recommendations based on your pet\'s needs and preferences.',

                    // Marketplace
                    petSupplyMarketplace: 'Pet Supply Marketplace',
                    qualityProducts: 'Quality products for your beloved pets',
                    searchProducts: 'Search products...',
                    allCategories: 'All Categories',
                    sortByName: 'Sort by Name',
                    sortByPriceLow: 'Price: Low to High',
                    sortByPriceHigh: 'Price: High to Low',
                    sortByRating: 'Sort by Rating',
                    showingResults: 'Showing {count} of {total} products',
                    viewCart: 'View Cart',
                    addToCart: 'Add to Cart',
                    addedToCart: 'Added to Cart',
                    outOfStock: 'Out of Stock',
                    view: 'View',
                    noProductsFound: 'No products found',
                    tryAdjustingSearch: 'Try adjusting your search or filter criteria',
                    shopByCategory: 'Shop by Category',

                    // Cart
                    shoppingCart: 'Shopping Cart',
                    orderSummary: 'Order Summary',
                    subtotal: 'Subtotal',
                    discount: 'Discount',
                    shipping: 'Shipping',
                    total: 'Total',
                    cashOnDelivery: 'Cash on Delivery',
                    proceedToCheckout: 'Proceed to Checkout',
                    continueShopping: 'Continue Shopping',
                    yourCartIsEmpty: 'Your cart is empty',
                    cartEmptyMessage: 'Looks like you haven\'t added any items to your cart yet.',
                    item: 'item',
                    items: 'items',
                    each: 'each',
                    save: 'Save',
                    onlyLeftInStock: 'Only {count} left in stock!',

                    // Common
                    brand: 'Brand',
                    weight: 'Weight',
                    rating: 'Rating',
                    reviews: 'reviews',
                    price: 'Price',
                    quantity: 'Quantity',
                    remove: 'Remove',
                    loading: 'Loading...',
                    error: 'Error',
                    success: 'Success',

                    // Login/Register
                    email: 'Email Address',
                    password: 'Password',
                    rememberMe: 'Remember me',
                    forgotPassword: 'Forgot your password?',
                    dontHaveAccount: 'Don\'t have an account?',
                    signUpHere: 'Sign up here',
                    demoCredentials: 'Demo Credentials:',
                    regularUser: 'Regular User:',
                    adminUser: 'Admin User:',

                    // Footer
                    allRightsReserved: 'All rights reserved.',
                    privacyPolicy: 'Privacy Policy',
                    termsOfService: 'Terms of Service',
                    cookiePolicy: 'Cookie Policy',
                }
            },
            si: {
                translation: {
                    // Navigation
                    home: 'මුල් පිටුව',
                    marketplace: 'වෙළඳපොළ',
                    cart: 'ගැලරිය',
                    signIn: 'පුරන්න',
                    getStarted: 'ආරම්භ කරන්න',
                    features: 'විශේෂාංග',
                    about: 'අප ගැන',
                    testimonials: 'සාක්ෂි',
                    faq: 'නිති අසන ප්‍රශ්න',

                    // Landing Page
                    heroTitle: 'ඔබේ සුරතල් සතුන්ගේ සෞඛ්‍යය, අපගේ ප්‍රමුඛතාවය',
                    heroSubtitle: 'AI-බලගැන්වූ සුරතල් සතුන්ගේ සෞඛ්‍ය වේදිකාවක් ලෙස සවිස්තරාත්මක සත්කාර විසඳුම්, විශේෂඥ සත්ව වෛද්‍ය සම්බන්ධතා සහ ඔබේ ප්‍රියතම සහයින් සඳහා ස්මාර්ට් සෞඛ්‍ය නිරීක්ෂණ සපයයි.',
                    getStartedBtn: 'ආරම්භ කරන්න',
                    watchDemo: 'ඩෙමෝ බලන්න',
                    everythingYourPetNeeds: 'ඔබේ සුරතල් සතුන්ට අවශ්‍ය සියල්ල',
                    comprehensivePetCare: 'AI-බලගැන්වූ විනිශ්චය, විශේෂඥ සත්ව වෛද්‍ය සම්බන්ධතා සහ ස්මාර්ට් සෞඛ්‍ය නිරීක්ෂණ මෙවලම් සහිත සවිස්තරාත්මක සුරතල් සතුන්ගේ සත්කාර වේදිකාව.',
                    aboutPetHealthPlatform: 'PetHealth වේදිකාව ගැන',
                    aboutDescription: 'තාක්ෂණය හරහා සුරතල් සතුන්ගේ සත්කාර විප්ලවීය කිරීමට අප උනන්දුය. අපගේ වේදිකාව කෘතිම බුද්ධියේ බලය විශේෂඥ සත්ව වෛද්‍ය දැනුම සමඟ ඒකාබද්ධ කර ඔබේ ප්‍රියතම සුරතල් සතුන් සඳහා හොඳම හැකි සත්කාර සපයයි.',
                    aiPoweredHealthDiagnostics: 'AI-බලගැන්වූ සෞඛ්‍ය විනිශ්චය',
                    expertVeterinarianNetwork: 'විශේෂඥ සත්ව වෛද්‍ය ජාලය',
                    smartHealthMonitoring: 'ස්මාර්ට් සෞඛ්‍ය නිරීක්ෂණය',
                    premiumPetMarketplace: 'ප්‍රිමියම් සුරතල් සතුන්ගේ වෙළඳපොළ',
                    whatPetParentsSay: 'සුරතල් දෙමාපියන් කියන දේ',
                    joinThousandsSatisfied: 'PetHealth වේදිකාව විශ්වාස කරන සුරතල් සතුන්ගේ අයිතිකරුවන් සමඟ එකතු වන්න',
                    readyToGiveBestCare: 'ඔබේ සුරතල් සතුන්ට හොඳම සත්කාර ලබා දීමට සූදානම්ද?',
                    joinThousandsPetParents: 'ඔවුන්ගේ සුරතල් සතුන්ගේ සෞඛ්‍යය සහ යහපැවැත්ම සඳහා PetHealth වේදිකාව විශ්වාස කරන දහස් ගණනක් සුරතල් දෙමාපියන් සමඟ එකතු වන්න.',
                    revolutionizingPetCare: 'තාක්ෂණය සහ සහානුකම් හරහා සුරතල් සතුන්ගේ සත්කාර විප්ලවීය කිරීම. සවිස්තරාත්මක සුරතල් සතුන්ගේ සෞඛ්‍ය කළමනාකරණය සඳහා ඔබේ විශ්වසනීය හවුල්කරුවා.',
                    platform: 'වේදිකාව',
                    aboutUs: 'අප ගැන',

                    // Stats
                    happyPetParents: 'සතුටු සුරතල් දෙමාපියන්',
                    expertVeterinarians: 'විශේෂඥ සත්ව වෛද්‍යවරුන්',
                    accuracyRate: 'නිරවද්‍යතා අනුපාතය',
                    aiSupport: 'AI සහාය',
                    aiPoweredDiagnostics: 'AI-බලගැන්වූ විනිශ්චය',
                    expertVetNetwork: 'විශේෂඥ සත්ව වෛද්‍ය ජාලය',
                    smartReminders: 'ස්මාර්ට් මතක් කිරීම්',
                    roundTheClockSupport: '24/7 සහාය',

                    // Features
                    aiDiagnostics: 'AI-බලගැන්වූ සෞඛ්‍ය විනිශ්චය',
                    aiDiagnosticsDesc: 'අපගේ උසස් AI රෝග ලක්ෂණ පරීක්ෂකය සමඟ ක්ෂණික සෞඛ්‍ය තොරතුරු ලබා ගන්න. ඔබේ සුරතල් සතුන්ගේ සෞඛ්‍ය රටා නිරීක්ෂණය කරන්න සහ පුද්ගලීකරණය කළ නිර්දේශ ලබා ගන්න.',
                    findVets: 'විශේෂඥ සත්ව වෛද්‍යවරුන් සොයන්න',
                    findVetsDesc: 'විස්තරාත්මක පැතිකඩ සහ ශ්‍රේණිගත කිරීම් සමඟ ඔබේ ප්‍රදේශයේ සුදුසුකම් ලත් සත්ව වෛද්‍යවරුන් සොයා ගන්න. ඔබේ සුරතල් සතුන් සඳහා හොඳම සත්කාර ලබා ගන්න.',
                    smartReminders: 'ස්මාර්ට් සෞඛ්‍ය මතක් කිරීම්',
                    smartRemindersDesc: 'වැදගත් සුරතල් සතුන්ගේ සත්කාර කාර්යයන් කිසි විටෙක අතපසු නොකරන්න. වැක්සින, ඖෂධ සහ ගෝමිං සැසි සඳහා කාලෝචිත මතක් කිරීම් ලබා ගන්න.',
                    premiumMarketplace: 'ප්‍රිමියම් සුරතල් සතුන්ගේ වෙළඳපොළ',
                    premiumMarketplaceDesc: 'උසස් ගුණාත්මක සුරතල් සතුන්ගේ අවශ්‍යතා, ආහාර, සෙල්ලම් සහ සෞඛ්‍ය නිෂ්පාදන සඳහා සාප්පු සවි කරන්න. ඔබේ සුරතල් සතුන්ගේ අවශ්‍යතා සහ අභිප්‍රේත අනුව නිර්දේශ ලබා ගන්න.',

                    // Marketplace
                    petSupplyMarketplace: 'සුරතල් සතුන්ගේ අවශ්‍යතා වෙළඳපොළ',
                    qualityProducts: 'ඔබේ ප්‍රියතම සුරතල් සතුන් සඳහා උසස් ගුණාත්මක නිෂ්පාදන',
                    searchProducts: 'නිෂ්පාදන සොයන්න...',
                    allCategories: 'සියලුම කාණ්ඩ',
                    sortByName: 'නම අනුව වර්ග කරන්න',
                    sortByPriceLow: 'මිල: අඩු සිට ඉහළ',
                    sortByPriceHigh: 'මිල: ඉහළ සිට අඩු',
                    sortByRating: 'ශ්‍රේණිගත කිරීම අනුව වර්ග කරන්න',
                    showingResults: '{total} නිෂ්පාදන වලින් {count} පෙන්වමින්',
                    viewCart: 'ගැලරිය බලන්න',
                    addToCart: 'ගැලරියට එකතු කරන්න',
                    addedToCart: 'ගැලරියට එකතු කරන ලදී',
                    outOfStock: 'ඉතිරි නැත',
                    view: 'බලන්න',
                    noProductsFound: 'නිෂ්පාදන හමු නොවීය',
                    tryAdjustingSearch: 'ඔබේ සෙවීම හෝ පෙරණි නිර්ණායක සකස් කිරීමට උත්සාහ කරන්න',
                    shopByCategory: 'කාණ්ඩ අනුව සාප්පු සවි කරන්න',

                    // Cart
                    shoppingCart: 'සාප්පු ගැලරිය',
                    orderSummary: 'ඇණවුම් සාරාංශය',
                    subtotal: 'උප එකතුව',
                    discount: 'වට්ටම',
                    shipping: 'නැව්ගත කිරීම',
                    total: 'මුළු එකතුව',
                    cashOnDelivery: 'භාණ්ඩ ලබා ගැනීමේදී මුදල්',
                    proceedToCheckout: 'ඇණවුම් කිරීමට ඉදිරියට යන්න',
                    continueShopping: 'සාප්පු සවි කිරීම දිගටම කරගෙන යන්න',
                    yourCartIsEmpty: 'ඔබේ ගැලරිය හිස්ය',
                    cartEmptyMessage: 'ඔබේ ගැලරියට තවමත් කිසිදු අයිතමයක් එකතු කර නැත.',
                    item: 'අයිතමය',
                    items: 'අයිතම',
                    each: 'එක් එක්',
                    save: 'සුරකින්න',
                    onlyLeftInStock: 'ගබඩාවේ {count} ක් පමණක් ඉතිරිය!',

                    // Common
                    brand: 'වෙළඳ නාමය',
                    weight: 'බර',
                    rating: 'ශ්‍රේණිගත කිරීම',
                    reviews: 'සමාලෝචන',
                    price: 'මිල',
                    quantity: 'ප්‍රමාණය',
                    remove: 'ඉවත් කරන්න',
                    loading: 'පූරණය වෙමින්...',
                    error: 'දෝෂය',
                    success: 'සාර්ථකය',

                    // Login/Register
                    email: 'ඊමේල් ලිපිනය',
                    password: 'මුරපදය',
                    rememberMe: 'මාව මතක තබා ගන්න',
                    forgotPassword: 'ඔබේ මුරපදය අමතකද?',
                    dontHaveAccount: 'ගිණුමක් නැද්ද?',
                    signUpHere: 'මෙහි ලියාපදිංචි වන්න',
                    demoCredentials: 'ඩෙමෝ අක්තපත්‍ර:',
                    regularUser: 'සාමාන්‍ය පරිශීලක:',
                    adminUser: 'පරිපාලක පරිශීලක:',

                    // Footer
                    allRightsReserved: 'සියලුම අයිතිවාසිකම් ඇවිරිණි.',
                    privacyPolicy: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
                    termsOfService: 'සේවා නියමයන්',
                    cookiePolicy: 'කුකී ප්‍රතිපත්තිය',
                }
            }
        },
        fallbackLng: 'en',
        detection: {
            order: ['localStorage', 'navigator', 'htmlTag'],
            caches: ['localStorage']
        },
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
