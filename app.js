/**
 * Main Application Module
 * Handles authenticated user interactions and content management
 */

import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { initializeFirebase } from "./auth.js";

const auth = initializeFirebase();

// DOM Elements
const loginSection = document.getElementById("loginSection");
const mainContent = document.getElementById("mainContent");
const userEmail = document.getElementById("userEmail");
const userName = document.getElementById("userName");
const logoutBtn = document.getElementById("logoutBtn");

/**
 * Formats user display name from email
 * @param {string} email - User's email address
 * @returns {string} Formatted display name
 */
const getDisplayName = (email) => {
    return email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1);
};

/**
 * Updates the UI for authenticated user
 * @param {Object} user - Firebase user object
 */
const updateUIForAuthenticatedUser = (user) => {
    loginSection.style.display = "none";
    mainContent.style.display = "block";
    userEmail.textContent = user.email;
    userName.textContent = getDisplayName(user.email);
    console.log("✓ User authenticated:", user.email);
};

/**
 * Updates the UI for non-authenticated user
 */
const updateUIForUnauthenticatedUser = () => {
    loginSection.style.display = "flex";
    mainContent.style.display = "none";
    console.log("ℹ User not authenticated");
};

/**
 * Handles user logout
 */
const handleLogout = async () => {
    try {
        await signOut(auth);
        console.log("✓ User logged out successfully");
    } catch (error) {
        console.error("✗ Logout failed:", error);
    }
};

// Monitor Authentication State
onAuthStateChanged(auth, (user) => {
    if (user) {
        updateUIForAuthenticatedUser(user);
    } else {
        updateUIForUnauthenticatedUser();
    }
});

// Logout Button Event Listener
logoutBtn.addEventListener("click", handleLogout);

console.log("✓ App module loaded successfully");
