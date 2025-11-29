// Mock Authentication Service
// Simulates Firebase Auth for development without valid keys

class MockAuth {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('mockUser')) || null;
        this.listeners = [];
    }

    // Simulate signInWithPopup (e.g., Google, GitHub)
    async signInWithPopup(provider, customInput) {
        let email = 'mock@example.com';
        let displayName = 'Mock User';
        let photoURL = 'https://via.placeholder.com/150';

        if (provider?.providerId === 'google.com') {
            email = customInput || 'mock@example.com';
            displayName = email.split('@')[0];
        } else if (provider?.providerId === 'github.com') {
            const username = customInput || 'mockuser';
            email = `${username}@github.example.com`;
            displayName = username;
            photoURL = `https://github.com/${username}.png`;
        } else if (provider?.providerId === 'facebook.com') {
            // No input needed for now
        } else if (provider?.providerId === 'microsoft.com') {
            // No input needed for now
        }

        const user = {
            uid: 'mock-user-' + Date.now(),
            email: email,
            displayName: displayName,
            photoURL: photoURL,
            metadata: {
                lastSignInTime: new Date().toISOString()
            }
        };
        this._updateUser(user);
        return { user };
    }

    // Simulate signInWithEmailAndPassword
    async signInWithEmailAndPassword(email, password) {
        const user = {
            uid: 'mock-user-' + Date.now(),
            email: email,
            displayName: email.split('@')[0],
            metadata: {
                lastSignInTime: new Date().toISOString()
            }
        };
        this._updateUser(user);
        return { user };
    }

    // Simulate createUserWithEmailAndPassword
    async createUserWithEmailAndPassword(email, password) {
        return this.signInWithEmailAndPassword(email, password);
    }

    // Simulate signOut
    async signOut() {
        this._updateUser(null);
    }

    // Simulate onAuthStateChanged
    onAuthStateChanged(callback) {
        this.listeners.push(callback);
        // Trigger immediately with current state
        callback(this.currentUser);
        // Return unsubscribe function
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    // Internal helper to update state and notify listeners
    _updateUser(user) {
        this.currentUser = user;
        if (user) {
            localStorage.setItem('mockUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('mockUser');
        }
        this.listeners.forEach(listener => listener(this.currentUser));
    }
}

export const mockAuth = new MockAuth();
