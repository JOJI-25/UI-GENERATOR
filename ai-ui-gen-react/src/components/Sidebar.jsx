import React from 'react';
import { Sparkles, Loader2, ArrowLeft } from 'lucide-react';

export default function Sidebar({ prompt, setPrompt, handleGenerate, loading, onBack, projectName }) {
    return (
        <div className="w-[400px] bg-gray-900 border-r border-gray-800 flex flex-col h-full">
            <div className="p-6 border-b border-gray-800 flex items-center gap-3">
                {onBack && (
                    <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                )}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-white text-lg leading-tight">PromtGen UI</h1>
                        {projectName && <p className="text-xs text-gray-500 truncate max-w-[200px]">{projectName}</p>}
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-4 p-6">
                <label className="text-sm font-medium text-gray-400">
                    Describe your UI
                </label>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. A modern login card with email and password fields, indigo button, and glassmorphism effect..."
                    className="w-full h-48 bg-gray-800 border border-gray-700 rounded-xl p-4 text-sm text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none placeholder-gray-500 transition-all"
                />

                <button
                    onClick={handleGenerate}
                    disabled={loading || !prompt.trim()}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-auto"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Generating...</span>
                        </>
                    ) : (
                        <>
                            <Sparkles className="w-5 h-5" />
                            <span>Generate UI</span>
                        </>
                    )}
                </button>
            </div>

            <div className="p-6 pt-0 mt-auto border-t border-gray-800 text-xs text-gray-500 text-center">
                Powered by Google Gemini
            </div>
        </div>
    );
}
