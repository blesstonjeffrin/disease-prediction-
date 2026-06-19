/**
 * Firebase Authentication Module
 * Handles all authentication logic including signup, login, logout, and user management
 * Uses Firebase CDN (not npm modules)
 */

// ============================================
// FIREBASE INITIALIZATION
// ============================================

/**
 * Firebase configuration
 * These credentials are from your Firebase project
 */
const firebaseConfig = {
    apiKey: "AIzaSyBwJC5uN4uLlD5a5Fyi1DDt9yo0v79rBgI",
    authDomain: "project999-63d79.firebaseapp.com",
    projectId: "project999-63d79",
    storageBucket: "project999-63d79.firebasestorage.app",
    messagingSenderId: "372782461118",
    appId: "1:372782461118:web:eb398f19670bf33ac0aeef",
    measurementId: "G-0QEDKZZ27T"
};

// Initialize Firebase
let auth = null;
let db = null;

try {
    const app = firebase.initializeApp(firebaseConfig);
    auth = firebase.auth(app);
    db = firebase.firestore(app);
    console.log('✓ Firebase initialized successfully');
} catch (error) {
    console.error('✗ Firebase initialization error:', error);
}

// ============================================
// USER AUTHENTICATION FUNCTIONS
// ============================================

/**
 * Sign up a new user with email and password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @param {string} fullName - User's full name
 * @returns {Promise<Object>} User object on success
 */
export const signupUser = async (email, password, fullName) => {
    try {
        // Create user account in Firebase Authentication
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Store user information in Firestore
        await db.collection('users').doc(user.uid).set({
            uid: user.uid,
            email: email,
            fullName: fullName,
            createdAt: new Date(),
            lastLogin: new Date(),
            emailVerified: false
        });

        console.log('✓ User signed up successfully:', email);
        return user;
    } catch (error) {
        console.error('✗ Signup error:', error);
        throw error;
    }
};

/**
 * Log in a user with email and password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<Object>} User object on success
 */
export const loginUser = async (email, password) => {
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Update last login time in Firestore
        await db.collection('users').doc(user.uid).update({
            lastLogin: new Date()
        });

        console.log('✓ User logged in successfully:', email);
        return user;
    } catch (error) {
        console.error('✗ Login error:', error);
        throw error;
    }
};

/**
 * Log out the current user
 * @returns {Promise<void>}
 */
export const logoutUser = async () => {
    try {
        await auth.signOut();
        console.log('✓ User logged out successfully');
        localStorage.removeItem('rememberMe');
    } catch (error) {
        console.error('✗ Logout error:', error);
        throw error;
    }
};

/**
 * Check current authentication state
 * @param {Function} callback - Callback function to handle auth state
 * @returns {Function} Unsubscribe function
 */
export const checkAuthState = (callback) => {
    return auth.onAuthStateChanged((user) => {
        callback(user);
    });
};

/**
 * Get current logged-in user
 * @returns {Object|null} Current user or null
 */
export const getCurrentUser = () => {
    return auth.currentUser;
};

// ============================================
// USER INFORMATION FUNCTIONS
// ============================================

/**
 * Get user information from Firestore
 * @param {string} uid - User's unique ID
 * @returns {Promise<Object>} User information
 */
export const getUserInfo = async (uid) => {
    try {
        const doc = await db.collection('users').doc(uid).get();
        
        if (doc.exists) {
            return doc.data();
        } else {
            console.warn('User document not found');
            return null;
        }
    } catch (error) {
        console.error('✗ Error fetching user info:', error);
        throw error;
    }
};

/**
 * Update user profile information
 * @param {string} uid - User's unique ID
 * @param {Object} updates - Object containing fields to update
 * @returns {Promise<void>}
 */
export const updateUserProfile = async (uid, updates) => {
    try {
        await db.collection('users').doc(uid).update(updates);
        console.log('✓ User profile updated successfully');
    } catch (error) {
        console.error('✗ Error updating user profile:', error);
        throw error;
    }
};

// ============================================
// PASSWORD MANAGEMENT FUNCTIONS
// ============================================

/**
 * Update user password (requires recent authentication)
 * @param {string} currentPassword - User's current password
 * @param {string} newPassword - User's new password
 * @returns {Promise<void>}
 */
export const updatePassword = async (currentPassword, newPassword) => {
    try {
        const user = auth.currentUser;
        
        if (!user) {
            throw new Error('No user logged in');
        }

        // Re-authenticate user with current password
        const email = user.email;
        const credential = firebase.auth.EmailAuthProvider.credential(email, currentPassword);
        
        await user.reauthenticateWithCredential(credential);

        // Update password
        await user.updatePassword(newPassword);
        
        console.log('✓ Password updated successfully');
    } catch (error) {
        console.error('✗ Password update error:', error);
        throw error;
    }
};

/**
 * Send password reset email
 * @param {string} email - User's email address
 * @returns {Promise<void>}
 */
export const sendPasswordResetEmail = async (email) => {
    try {
        await auth.sendPasswordResetEmail(email);
        console.log('✓ Password reset email sent to:', email);
    } catch (error) {
        console.error('✗ Error sending password reset email:', error);
        throw error;
    }
};

/**
 * Reset password with reset code
 * @param {string} code - Password reset code from email
 * @param {string} newPassword - New password
 * @returns {Promise<void>}
 */
export const resetPasswordWithCode = async (code, newPassword) => {
    try {
        await auth.confirmPasswordReset(code, newPassword);
        console.log('✓ Password reset successfully');
    } catch (error) {
        console.error('✗ Error resetting password:', error);
        throw error;
    }
};

// ============================================
// ACCOUNT MANAGEMENT FUNCTIONS
// ============================================

/**
 * Delete user account and all associated data
 * @returns {Promise<void>}
 */
export const deleteAccount = async () => {
    try {
        const user = auth.currentUser;
        
        if (!user) {
            throw new Error('No user logged in');
        }

        // Delete user data from Firestore
        await db.collection('users').doc(user.uid).delete();

        // Delete user account from Firebase Authentication
        await user.delete();

        console.log('✓ Account deleted successfully');
    } catch (error) {
        console.error('✗ Error deleting account:', error);
        throw error;
    }
};

/**
 * Send email verification to user
 * @returns {Promise<void>}
 */
export const sendEmailVerification = async () => {
    try {
        const user = auth.currentUser;
        
        if (!user) {
            throw new Error('No user logged in');
        }

        await user.sendEmailVerification();
        console.log('✓ Verification email sent');
    } catch (error) {
        console.error('✗ Error sending verification email:', error);
        throw error;
    }
};

/**
 * Check if user email is verified
 * @returns {boolean} True if email is verified
 */
export const isEmailVerified = () => {
    const user = auth.currentUser;
    return user ? user.emailVerified : false;
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format Firebase error message for user display
 * @param {Object} error - Firebase error object
 * @returns {string} Formatted error message
 */
export const formatErrorMessage = (error) => {
    const errorMessages = {
        'auth/email-already-in-use': 'This email is already registered',
        'auth/weak-password': 'Password is too weak. Use at least 6 characters',
        'auth/invalid-email': 'Invalid email address',
        'auth/user-not-found': 'No account found with this email',
        'auth/wrong-password': 'Incorrect password',
        'auth/user-disabled': 'This account has been disabled',
        'auth/too-many-requests': 'Too many login attempts. Please try again later',
        'auth/network-request-failed': 'Network error. Check your connection',
        'auth/operation-not-allowed': 'This operation is not allowed'
    };

    return errorMessages[error.code] || error.message || 'An error occurred';
};

console.log('✓ Auth module loaded successfully');
