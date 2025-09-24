import React from 'react';

const TestComponent = () => {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Test Component</h1>
            <p className="text-gray-600">This is a test component to verify routing is working.</p>
            <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                ✅ Component is loading successfully!
            </div>
        </div>
    );
};

export default TestComponent; 