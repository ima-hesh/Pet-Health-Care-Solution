import { HeartIcon } from '@heroicons/react/24/outline';

const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Left side - Form */}
            <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white shadow-lg z-10 relative">
                <div className="max-w-md w-full space-y-8 my-20">
                    <div className="text-center">
                        <div className="flex justify-center">
                            <HeartIcon className="h-12 w-12 text-primary-500" />
                        </div>
                        <h2 className="mt-6 text-3xl font-bold text-gray-900">
                            PetHealth Platform
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            AI-Driven Pet Health Diagnostics and Smart Care Solutions
                        </p>
                    </div>
                    {children}
                </div>
            </div>

            {/* Right side - Unsplash Image with overlay */}
            <div className="hidden lg:block lg:w-1/2 relative">
                <img
                    src="https://plus.unsplash.com/premium_photo-1663047910718-c8758a6785e9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Happy pet with owner"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 h-full flex items-center justify-center">
                    <div className="text-center text-white px-8">
                        <HeartIcon className="h-24 w-24 mx-auto mb-6 opacity-90" />
                        <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
                            Your Pet's Health, Our Priority
                        </h1>
                        <p className="text-xl opacity-90 mb-8 drop-shadow">
                            Comprehensive pet care with AI-powered diagnostics, expert veterinarians, and smart reminders.
                        </p>
                        <div className="grid grid-cols-1 gap-4 text-left max-w-md mx-auto">
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                <span>AI Symptom Checker</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                <span>Veterinarian Locator</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                <span>Smart Vaccination Reminders</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                <span>Pet Supply Marketplace</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout; 