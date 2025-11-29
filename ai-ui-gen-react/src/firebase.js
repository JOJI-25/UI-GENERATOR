import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    FacebookAuthProvider,
    GithubAuthProvider,
    OAuthProvider,
    signInWithPopup as firebaseSignInWithPopup,
    signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword,
    createUserWithEmailAndPassword as firebaseCreateUserWithEmailAndPassword,
    onAuthStateChanged as firebaseOnAuthStateChanged,
    signOut as firebaseSignOut
} from "firebase/auth";
import { mockAuth } from "./mockAuth";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Helper to check if config is valid
const isConfigValid = (config) => {
    return config.apiKey && config.authDomain && config.projectId;
};

let app;
let auth;
let googleProvider;
let facebookProvider;
let githubProvider;
let microsoftProvider;

if (isConfigValid(firebaseConfig)) {
    try {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        googleProvider = new GoogleAuthProvider();
        facebookProvider = new FacebookAuthProvider();
        githubProvider = new GithubAuthProvider();
        microsoftProvider = new OAuthProvider('microsoft.com');
    } catch (error) {
        console.error("Firebase initialization error:", error);
    }
} else {
    console.warn("Firebase config missing. Using Mock Authentication.");
    auth = {
        get currentUser() { return mockAuth.currentUser; },
        // We add a flag to identify it as mock
        isMock: true
    };
    // Mock providers
    googleProvider = { providerId: 'google.com' };
    facebookProvider = { providerId: 'facebook.com' };
    githubProvider = { providerId: 'github.com' };
    microsoftProvider = { providerId: 'microsoft.com' };
}

// Wrapper functions
export const signInWithPopup = (authInstance, provider, customInput) => {
    if (isConfigValid(firebaseConfig)) {
        return firebaseSignInWithPopup(authInstance, provider);
    }
    return mockAuth.signInWithPopup(provider, customInput);
};

export const signInWithEmailAndPassword = (authInstance, email, password) => {
    if (isConfigValid(firebaseConfig)) {
        return firebaseSignInWithEmailAndPassword(authInstance, email, password);
    }
    return mockAuth.signInWithEmailAndPassword(email, password);
};

export const createUserWithEmailAndPassword = (authInstance, email, password) => {
    if (isConfigValid(firebaseConfig)) {
        return firebaseCreateUserWithEmailAndPassword(authInstance, email, password);
    }
    return mockAuth.createUserWithEmailAndPassword(email, password);
};

export const onAuthStateChanged = (authInstance, nextOrObserver, error, completed) => {
    if (isConfigValid(firebaseConfig)) {
        return firebaseOnAuthStateChanged(authInstance, nextOrObserver, error, completed);
    }
    return mockAuth.onAuthStateChanged(nextOrObserver);
};

export const signOut = (authInstance) => {
    if (isConfigValid(firebaseConfig)) {
        return firebaseSignOut(authInstance);
    }
    return mockAuth.signOut();
};

export { auth, googleProvider, facebookProvider, githubProvider, microsoftProvider };
