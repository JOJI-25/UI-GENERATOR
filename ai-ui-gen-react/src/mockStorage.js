import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'antigravity_projects';

export const mockStorage = {
    getProjects: (userId) => {
        const projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        // In a real app we'd filter by userId, but for local mock we'll just return all
        // or filter if we actually had user IDs stored. 
        // For now, let's assume all local projects belong to the current user.
        return projects.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    },

    createProject: (userId, name) => {
        const projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const newProject = {
            id: uuidv4(),
            userId,
            name,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            code: '' // Initial empty code
        };
        projects.push(newProject);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
        return newProject;
    },

    getProject: (projectId) => {
        const projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        return projects.find(p => p.id === projectId);
    },

    saveProject: (projectId, code) => {
        const projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const index = projects.findIndex(p => p.id === projectId);
        if (index !== -1) {
            projects[index].code = code;
            projects[index].updatedAt = new Date().toISOString();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
            return projects[index];
        }
        return null;
    },

    deleteProject: (projectId) => {
        console.log("mockStorage: Deleting project", projectId);
        let projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const initialLength = projects.length;
        projects = projects.filter(p => p.id !== projectId);
        console.log(`mockStorage: Deleted. Count: ${initialLength} -> ${projects.length}`);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }
};
