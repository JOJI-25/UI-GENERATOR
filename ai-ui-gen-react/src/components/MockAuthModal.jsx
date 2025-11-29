import React, { useState } from 'react';
import { User } from 'lucide-react';
import { GoogleLogo, GitHubLogo, FacebookLogo, MicrosoftLogo } from './ProviderLogos';

const MockAuthModal = ({ isOpen, onClose, provider, onSubmit, isSignUp = false }) => {
    if (!isOpen) return null;

    const [inputValue, setInputValue] = useState('');
    const [view, setView] = useState('list'); // 'list' or 'input'

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(inputValue);
        setInputValue('');
        setView('list');
    };

    const isGoogle = provider?.providerId === 'google.com';
    const isGithub = provider?.providerId === 'github.com';
    const isFacebook = provider?.providerId === 'facebook.com';
    const isMicrosoft = provider?.providerId === 'microsoft.com';

    const title = isSignUp ? 'Sign up' : 'Sign in';
    const actionText = isSignUp ? 'continue to PromtGen UI' : 'continue to PromtGen UI';

    // Google Account Chooser UI
    if (isGoogle) {
        return (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm font-sans" onClick={onClose}>
                <div className="bg-[#202124] text-white rounded-[28px] w-full max-w-[400px] overflow-hidden shadow-2xl border border-[#303134]" onClick={(e) => e.stopPropagation()}>
                    {view === 'list' ? (
                        <>
                            <div className="p-8 pb-4 text-center">
                                <div className="flex justify-center mb-4">
                                    <GoogleLogo className="w-12 h-12" />
                                </div>
                                <h2 className="text-2xl font-normal mb-2">{title} with Google</h2>
                                <p className="text-[#e8eaed] text-base">Choose an account <br /> to {actionText}</p>
                            </div>

                            <div className="px-4 pb-4">
                                <div
                                    onClick={() => onSubmit('jojicg25@gmail.com')}
                                    className="flex items-center gap-3 p-3 rounded-full hover:bg-[#303134] cursor-pointer transition-colors border-b border-[#3c4043]"
                                >
                                    <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-sm font-medium">J</div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-sm">JOJI CG</div>
                                        <div className="text-xs text-[#9aa0a6] truncate">jojicg25@gmail.com</div>
                                    </div>
                                </div>

                                <div
                                    onClick={() => onSubmit('mpgroupmp5@gmail.com')}
                                    className="flex items-center gap-3 p-3 rounded-full hover:bg-[#303134] cursor-pointer transition-colors border-b border-[#3c4043]"
                                >
                                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-medium">G</div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-sm">Group 5</div>
                                        <div className="text-xs text-[#9aa0a6] truncate">mpgroupmp5@gmail.com</div>
                                    </div>
                                </div>

                                <div
                                    onClick={() => onSubmit('jofelcg@gmail.com')}
                                    className="flex items-center gap-3 p-3 rounded-full hover:bg-[#303134] cursor-pointer transition-colors border-b border-[#3c4043]"
                                >
                                    <img src="https://github.com/shadcn.png" className="w-8 h-8 rounded-full" alt="Jofel" />
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-sm">Jofel CG</div>
                                        <div className="text-xs text-[#9aa0a6] truncate">jofelcg@gmail.com</div>
                                    </div>
                                    <div className="text-xs text-[#9aa0a6]">Signed out</div>
                                </div>

                                <div
                                    onClick={() => setView('input')}
                                    className="flex items-center gap-3 p-3 rounded-full hover:bg-[#303134] cursor-pointer transition-colors mt-1"
                                >
                                    <div className="w-8 h-8 rounded-full border border-[#5f6368] flex items-center justify-center">
                                        <User className="w-4 h-4 text-[#e8eaed]" />
                                    </div>
                                    <div className="font-medium text-sm text-[#e8eaed]">Use another account</div>
                                </div>
                            </div>

                            <div className="p-8 pt-4 text-xs text-[#9aa0a6] text-center border-t border-[#3c4043] mt-2">
                                To continue, Google will share your name, email address, and profile picture with PromtGen UI. Before using this app, you can review PromtGen UI's <span className="text-[#8ab4f8] cursor-pointer">privacy policy</span> and <span className="text-[#8ab4f8] cursor-pointer">terms of service</span>.
                            </div>
                        </>
                    ) : (
                        <div className="p-8">
                            <div className="flex justify-center mb-4">
                                <GoogleLogo className="w-12 h-12" />
                            </div>
                            <h2 className="text-2xl font-normal text-center mb-2">{title}</h2>
                            <p className="text-[#e8eaed] text-base text-center mb-8">to {actionText}</p>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-8 relative">
                                    <input
                                        type="email"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        className="w-full bg-transparent border border-[#5f6368] rounded-[4px] px-3 py-3 text-white focus:border-[#8ab4f8] focus:ring-1 focus:ring-[#8ab4f8] outline-none transition-colors peer"
                                        placeholder=" "
                                        autoFocus
                                    />
                                    <label className="absolute left-3 top-3 text-[#9aa0a6] text-base transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-[#202124] peer-focus:px-1 peer-focus:text-[#8ab4f8] peer-not-placeholder-shown:-top-2.5 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:bg-[#202124] peer-not-placeholder-shown:px-1 pointer-events-none">
                                        Email or phone
                                    </label>
                                </div>

                                <div className="flex justify-between items-center">
                                    <button type="button" onClick={() => setView('list')} className="text-[#8ab4f8] font-medium text-sm hover:bg-[#8ab4f8]/10 px-2 py-1.5 rounded">
                                        Back
                                    </button>
                                    <button type="submit" className="bg-[#8ab4f8] text-[#202124] px-6 py-2 rounded-full font-medium text-sm hover:bg-[#7c9ee6] transition-colors">
                                        Next
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // GitHub Login UI
    if (isGithub) {
        return (
            <div className="fixed inset-0 bg-[#0d1117] flex items-center justify-center z-50 font-sans" onClick={onClose}>
                <div className="w-full max-w-[340px] p-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-center mb-6">
                        <GitHubLogo className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-2xl font-light text-white text-center mb-4">{title} to GitHub</h1>

                    <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4">
                        <form onSubmit={handleSubmit}>
                            <label className="block text-sm text-white mb-2">Username or email address</label>
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3 py-1.5 text-white focus:border-[#58a6ff] focus:ring-2 focus:ring-[#58a6ff]/30 outline-none mb-4 text-sm"
                                autoFocus
                            />

                            <label className="block text-sm text-white mb-2">
                                <div className="flex justify-between">
                                    <span>Password</span>
                                    <span className="text-[#58a6ff] text-xs cursor-pointer">Forgot password?</span>
                                </div>
                            </label>
                            <input
                                type="password"
                                className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3 py-1.5 text-white focus:border-[#58a6ff] focus:ring-2 focus:ring-[#58a6ff]/30 outline-none mb-4 text-sm"
                            />

                            <button type="submit" className="w-full bg-[#238636] text-white font-medium py-1.5 rounded-[6px] hover:bg-[#2ea043] border border-[rgba(240,246,252,0.1)] transition-colors text-sm">
                                Sign in
                            </button>
                        </form>
                    </div>

                    <div className="mt-4 border border-[#30363d] rounded-md p-4 text-center">
                        <span className="text-[#58a6ff] text-sm cursor-pointer">Sign in with a passkey</span>
                    </div>

                    <div className="mt-4 text-center">
                        <span className="text-[#58a6ff] text-xs cursor-pointer" onClick={onClose}>Cancel</span>
                    </div>
                </div>
            </div>
        );
    }

    // Facebook Login UI
    if (isFacebook) {
        return (
            <div className="fixed inset-0 bg-[#f0f2f5] flex items-center justify-center z-50 font-sans" onClick={onClose}>
                <div className="w-full max-w-[396px] bg-white rounded-lg shadow-xl p-4 pt-5 pb-6 text-center" onClick={(e) => e.stopPropagation()}>
                    <div className="text-[#1877f2] font-bold text-4xl mb-4">facebook</div>
                    <div className="text-lg mb-4">Log Into Facebook</div>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            className="w-full border border-[#dddfe2] rounded-md px-4 py-3.5 text-lg mb-3 focus:border-[#1877f2] focus:ring-1 focus:ring-[#1877f2] outline-none"
                            placeholder="Email or Phone Number"
                            autoFocus
                        />
                        <input
                            type="password"
                            className="w-full border border-[#dddfe2] rounded-md px-4 py-3.5 text-lg mb-3 focus:border-[#1877f2] focus:ring-1 focus:ring-[#1877f2] outline-none"
                            placeholder="Password"
                        />
                        <button type="submit" className="w-full bg-[#1877f2] text-white font-bold text-xl py-2.5 rounded-md hover:bg-[#166fe5] transition-colors mb-3">
                            Log In
                        </button>
                        <div className="text-[#1877f2] text-sm mb-4 cursor-pointer hover:underline">Forgot Account?</div>
                        <div className="border-t border-[#dadde1] my-4"></div>
                        <button type="button" onClick={onClose} className="bg-[#42b72a] text-white font-bold text-lg px-4 py-2.5 rounded-md hover:bg-[#36a420] transition-colors">
                            Create New Account
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // Microsoft Login UI
    if (isMicrosoft) {
        return (
            <div className="fixed inset-0 bg-[#000] bg-opacity-50 flex items-center justify-center z-50 font-sans backdrop-blur-sm" onClick={onClose}>
                <div className="bg-white p-11 w-full max-w-[440px] shadow-lg" onClick={(e) => e.stopPropagation()}>
                    <MicrosoftLogo className="w-28 h-6 mb-4" />
                    <h2 className="text-2xl font-semibold text-[#1b1b1b] mb-2">{title}</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            className="w-full border-b border-[#666] py-2 text-[15px] mb-4 focus:border-[#0067b8] outline-none placeholder-[#666]"
                            placeholder="Email, phone, or Skype"
                            autoFocus
                        />
                        <div className="text-[13px] text-[#666] mb-4">
                            No account? <span className="text-[#0067b8] cursor-pointer hover:underline">Create one!</span>
                        </div>
                        <div className="text-[13px] text-[#0067b8] mb-8 cursor-pointer hover:underline">
                            Sign in with a security key <span className="inline-block rounded-full border border-[#666] w-3.5 h-3.5 text-center leading-3 ml-1">?</span>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={onClose} className="bg-[#ccc] text-[#1b1b1b] px-8 py-1.5 min-w-[108px] text-[15px] hover:bg-[#b3b3b3] transition-colors">
                                Back
                            </button>
                            <button type="submit" className="bg-[#0067b8] text-white px-8 py-1.5 min-w-[108px] text-[15px] hover:bg-[#005da6] transition-colors">
                                Next
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    return null;
};

export default MockAuthModal;
