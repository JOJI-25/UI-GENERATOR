import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Folder, Clock, LogOut, Trash2 } from 'lucide-react';
import { auth, signOut } from '../firebase';
import { mockStorage } from '../mockStorage';
import CreateProjectModal from './CreateProjectModal';
import DeleteConfirmationModal from './DeleteConfirmationModal';

export default function Dashboard({ user }) {
    const [projects, setProjects] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, projectId: null, projectName: '' });
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            loadProjects(user.uid);
        }
    }, [user]);

    const loadProjects = (userId) => {
        const userProjects = mockStorage.getProjects(userId);
        setProjects(userProjects);
    };

    const handleCreateProject = (name) => {
        if (user) {
            const newProject = mockStorage.createProject(user.uid, name);
            setIsModalOpen(false);
            navigate(`/project/${newProject.id}`);
        }
    };

    const handleDeleteClick = (e, project) => {
        e.preventDefault();
        e.stopPropagation();
        setDeleteModal({ isOpen: true, projectId: project.id, projectName: project.name });
    };

    const confirmDelete = () => {
        const { projectId } = deleteModal;
        if (projectId) {
            try {
                mockStorage.deleteProject(projectId);
                setProjects(prev => prev.filter(p => p.id !== projectId));
                setDeleteModal({ isOpen: false, projectId: null, projectName: '' });
            } catch (error) {
                console.error("Error deleting project:", error);
                alert("Failed to delete project.");
            }
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-gray-900 font-sans text-white">
            <CreateProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateProject}
            />

            <DeleteConfirmationModal
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ ...deleteModal, isOpen: false })}
                onConfirm={confirmDelete}
                projectName={deleteModal.projectName}
            />

            {/* Header */}
            <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <Folder className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg">PromtGen UI</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400">
                            {user?.email || 'User'}
                        </span>
                        <button
                            onClick={handleSignOut}
                            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
                            title="Sign Out"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">Hello, {user?.displayName || user?.email?.split('@')[0] || 'User'}</h1>
                    <p className="text-gray-400">Here are your projects</p>
                </div>

                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-semibold text-white">Your Projects</h2>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        <span>New Project</span>
                    </button>
                </div>

                {projects.length === 0 ? (
                    <div className="text-center py-20 bg-gray-800/50 rounded-2xl border border-gray-800 border-dashed">
                        <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Folder className="w-8 h-8 text-gray-500" />
                        </div>
                        <h3 className="text-lg font-medium text-white mb-2">No projects yet</h3>
                        <p className="text-gray-400 mb-6">Create your first project to start generating UI designs.</p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                            Create a project
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col gap-3">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="bg-gray-800 rounded-xl border border-gray-700 hover:border-indigo-500/50 hover:bg-gray-750 transition-all group flex items-center justify-between overflow-hidden"
                            >
                                <div
                                    onClick={() => navigate(`/project/${project.id}`)}
                                    className="flex-1 flex items-center gap-4 p-4 cursor-pointer"
                                >
                                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center group-hover:bg-indigo-600/20 group-hover:text-indigo-400 transition-colors">
                                        <Folder className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-white group-hover:text-indigo-400 transition-colors">
                                            {project.name}
                                        </h3>
                                        <span className="text-xs text-gray-500 font-mono">v1.0</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 bg-gray-800/50 h-full border-l border-gray-700/50">
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Clock className="w-4 h-4" />
                                        <span>{formatDate(project.updatedAt)}</span>
                                    </div>
                                    <button
                                        onClick={(e) => handleDeleteClick(e, project)}
                                        className="p-2 hover:bg-red-500/10 text-gray-500 hover:text-red-500 rounded-lg transition-colors"
                                        title="Delete Project"
                                        data-testid="delete-btn"
                                    >
                                        <Trash2 className="w-4 h-4 pointer-events-none" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
