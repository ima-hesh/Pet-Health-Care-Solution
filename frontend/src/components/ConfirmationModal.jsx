import { useEffect } from 'react';
import { ExclamationTriangleIcon, TrashIcon, XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

function ConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    type = "warning", // warning, danger, success, info
    isLoading = false
}) {
    // Handle escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen && !isLoading) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose, isLoading]);

    if (!isOpen) return null;

    const getTypeStyles = () => {
        switch (type) {
            case 'danger':
                return {
                    icon: TrashIcon,
                    iconColor: 'text-red-600',
                    iconBg: 'bg-red-100',
                    confirmBg: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
                    borderColor: 'border-red-200'
                };
            case 'success':
                return {
                    icon: CheckCircleIcon,
                    iconColor: 'text-green-600',
                    iconBg: 'bg-green-100',
                    confirmBg: 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
                    borderColor: 'border-green-200'
                };
            case 'info':
                return {
                    icon: ExclamationTriangleIcon,
                    iconColor: 'text-blue-600',
                    iconBg: 'bg-blue-100',
                    confirmBg: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
                    borderColor: 'border-blue-200'
                };
            default: // warning
                return {
                    icon: ExclamationTriangleIcon,
                    iconColor: 'text-yellow-600',
                    iconBg: 'bg-yellow-100',
                    confirmBg: 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500',
                    borderColor: 'border-yellow-200'
                };
        }
    };

    const styles = getTypeStyles();
    const IconComponent = styles.icon;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                {/* Background blur */}
                <div
                    className="fixed inset-0 backdrop-blur-[2px] bg-white/20 transition-all duration-300"
                    onClick={onClose}
                ></div>

                {/* Modal panel */}
                <div className="relative inline-block transform overflow-hidden rounded-xl bg-white/95 backdrop-blur-md text-left align-bottom shadow-2xl transition-all duration-300 ease-out sm:my-8 sm:w-full sm:max-w-lg sm:align-middle border border-white/20">
                    <div className={`px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-t-4 ${styles.borderColor}`}>
                        <div className="sm:flex sm:items-start">
                            <div className={`mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full ${styles.iconBg} sm:mx-0 sm:h-10 sm:w-10`}>
                                <IconComponent className={`h-6 w-6 ${styles.iconColor}`} aria-hidden="true" />
                            </div>
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                <h3 className="text-lg font-medium leading-6 text-gray-900">
                                    {title}
                                </h3>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-500">
                                        {message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50/50 backdrop-blur-sm px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                        <button
                            type="button"
                            className={`inline-flex w-full justify-center rounded-md border border-transparent px-4 py-2 text-base font-medium text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm ${styles.confirmBg} disabled:opacity-50 disabled:cursor-not-allowed`}
                            onClick={onConfirm}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <div className="flex items-center space-x-2">
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    <span>Processing...</span>
                                </div>
                            ) : (
                                confirmText
                            )}
                        </button>
                        <button
                            type="button"
                            className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            {cancelText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ConfirmationModal;
