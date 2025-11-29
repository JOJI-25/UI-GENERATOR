import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Folder } from 'lucide-react';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            {/* Header */}
            <header className="fixed top-0 w-full bg-white/80 backdrop-blur-sm border-b border-gray-100 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Folder className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl text-blue-900">PromtGen UI</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="px-4 py-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
                        >
                            Login
                        </button>
                        <button
                            onClick={() => navigate('/signup')}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-600/20"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center">
                <h1 className="text-5xl sm:text-6xl font-extrabold text-blue-900 tracking-tight mb-6">
                    Welcome to <span className="text-blue-600">PromtGen UI</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mb-10">
                    Generate beautiful, responsive UI components instantly with the power of AI.
                    Streamline your workflow and bring your ideas to life.
                </p>
                <button
                    onClick={() => navigate('/signup')}
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-all transform hover:scale-105 shadow-xl shadow-blue-600/30"
                >
                    Get Started
                </button>
            </main>
        </div>
    );
}
