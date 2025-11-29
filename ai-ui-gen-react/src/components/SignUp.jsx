import React, { useState } from 'react';
import { auth, googleProvider, facebookProvider, githubProvider, microsoftProvider, signInWithPopup, createUserWithEmailAndPassword } from '../firebase';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, Mail, Lock } from 'lucide-react';
import { GoogleLogo, GitHubLogo, FacebookLogo, MicrosoftLogo } from './ProviderLogos';
import MockAuthModal from './MockAuthModal';

export default function SignUp() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [mockModalOpen, setMockModalOpen] = useState(false);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const navigate = useNavigate();

    const handleSocialLogin = async (provider) => {
        setError('');

        // Check if we are using mock auth (auth.isMock is set in firebase.js)
        if (auth?.isMock) {
            setSelectedProvider(provider);
            setMockModalOpen(true);
            return;
        }

        setLoading(true);
        try {
            if (!auth) {
                throw new Error("Firebase not configured. Cannot login.");
            }
            await signInWithPopup(auth, provider);
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleMockSubmit = async (customInput) => {
        setMockModalOpen(false);
        setLoading(true);
        try {
            await signInWithPopup(auth, selectedProvider, customInput);
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            setSelectedProvider(null);
        }
    };

    const handleEmailSignUp = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (!auth) {
                throw new Error("Firebase not configured. Cannot sign up.");
            }
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <MockAuthModal
                isOpen={mockModalOpen}
                onClose={() => setMockModalOpen(false)}
                provider={selectedProvider}
                onSubmit={handleMockSubmit}
                isSignUp={true}
            />
            <div className="bg-gray-800 p-8 rounded-2xl w-full max-w-md border border-gray-700 shadow-xl">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">PromtGen UI</h1>
                </div>

                <h2 className="text-xl font-semibold text-white mb-6 text-center">Create Account</h2>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleEmailSignUp} className="space-y-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                        <div className="relative">
                            <Mail className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                        <div className="relative">
                            <Lock className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-gray-800 text-gray-400">Or sign up with</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={() => handleSocialLogin(googleProvider)}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2.5 rounded-lg transition-colors"
                    >
                        <GoogleLogo className="w-5 h-5" />
                        <span>Google</span>
                    </button>
                    <button
                        onClick={() => handleSocialLogin(githubProvider)}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2.5 rounded-lg transition-colors"
                    >
                        <GitHubLogo className="w-5 h-5" />
                        <span>GitHub</span>
                    </button>
                    <button
                        onClick={() => handleSocialLogin(facebookProvider)}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2.5 rounded-lg transition-colors"
                    >
                        <FacebookLogo className="w-5 h-5" />
                        <span>Facebook</span>
                    </button>
                    <button
                        onClick={() => handleSocialLogin(microsoftProvider)}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2.5 rounded-lg transition-colors"
                    >
                        <MicrosoftLogo className="w-5 h-5" />
                        <span>Microsoft</span>
                    </button>
                </div>

                <p className="mt-8 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
