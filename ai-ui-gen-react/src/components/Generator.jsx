import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Loader2, ArrowLeft, Save } from 'lucide-react';
import Sidebar from './Sidebar';
import Preview from './Preview';
import { mockStorage } from '../mockStorage';

export default function Generator() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [prompt, setPrompt] = useState('');
    const [generatedCode, setGeneratedCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const loadedProject = mockStorage.getProject(id);
            if (loadedProject) {
                setProject(loadedProject);
                setGeneratedCode(loadedProject.code || '');
            } else {
                navigate('/'); // Project not found
            }
        }
    }, [id, navigate]);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;

        const currentPrompt = prompt;
        setPrompt('');
        setLoading(true);
        setError(null);
        try {
            console.log("Starting generation...");
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
            console.log("API Key present:", !!apiKey);

            if (!apiKey) {
                const msg = 'Please set VITE_GEMINI_API_KEY in your .env file';
                alert(msg);
                setError(msg);
                setLoading(false);
                return;
            }

            const systemInstruction = `Return ONLY raw HTML code with inline Tailwind CSS classes. Do not wrap in markdown \`\`\` code blocks. Do not add explanations.
            
            MANDATORY: You MUST generate images for visual elements!
            Use the following URL format in the src attribute:
            'https://image.pollinations.ai/prompt/{description}'
            
            Replace {description} with a detailed, URL-encoded description of the image content.
            Example: <img src="https://image.pollinations.ai/prompt/futuristic%20city%20skyline%20at%20sunset" alt="City Skyline" />
            
            Do NOT use placeholders like 'via.placeholder.com' or empty src attributes.
            Do NOT use background-image styles for main images. Use <img> tags.`;

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

            let fullPrompt;
            if (generatedCode) {
                fullPrompt = `${systemInstruction}\n\nHere is the current HTML code:\n${generatedCode}\n\nUser Modification Request: ${currentPrompt}\n\nReturn the updated HTML code with the requested changes applied. Keep the existing structure and styles unless asked to change. Ensure new images use Pollinations AI.`;
            } else {
                fullPrompt = `${systemInstruction}\n\nUser Prompt: ${currentPrompt}\n\nEnsure you include at least one <img> tag with a Pollinations AI URL.`;
            }

            console.log("Sending prompt to Gemini...");
            const result = await model.generateContent(fullPrompt);
            console.log("Received response from Gemini");
            const response = await result.response;
            const text = response.text();
            console.log("Generated text length:", text.length);

            const cleanText = text.replace(/```html/g, '').replace(/```/g, '').trim();

            setGeneratedCode(cleanText);

            // Auto-save after generation
            if (project) {
                mockStorage.saveProject(project.id, cleanText);
            }
        } catch (error) {
            console.error("Error generating UI:", error);
            setError(error.toString());
            alert("Failed to generate UI. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = () => {
        if (project) {
            setSaving(true);
            mockStorage.saveProject(project.id, generatedCode);
            setTimeout(() => setSaving(false), 500);
        }
    };

    if (!project) return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="flex h-screen bg-gray-900 font-sans">
            <Sidebar
                prompt={prompt}
                setPrompt={setPrompt}
                handleGenerate={handleGenerate}
                loading={loading}
                onBack={() => navigate('/')}
                projectName={project.name}
            />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {error && (
                    <div className="absolute top-4 left-4 right-4 bg-red-500 text-white p-4 rounded z-50">
                        Error: {error}
                    </div>
                )}
                {/* Header for saving status */}
                <Preview
                    code={generatedCode}
                    loading={loading}
                    onSave={handleSave}
                    isSaving={saving}
                />
            </div>
        </div>
    );
}
