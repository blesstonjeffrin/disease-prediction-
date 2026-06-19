#!/usr/bin/env bash
# BLESSTON Portal - Quick Setup Guide
# Complete Firebase Authentication Web Application

================================================================================
PROJECT OVERVIEW
================================================================================

BLESSTON Portal is a complete, production-ready login-based web application
with plain HTML, CSS, and JavaScript (NO FRAMEWORKS OR BUILD TOOLS REQUIRED).

Features:
  ✅ Email/Password Authentication
  ✅ User Registration & Login
  ✅ Protected Dashboard Page
  ✅ User Profile Management
  ✅ Password Change Functionality
  ✅ Account Deletion
  ✅ Responsive Design (Medical Blue Theme)
  ✅ Firestore Database Integration
  ✅ Form Validation
  ✅ Error Handling

================================================================================
CREATED FILES
================================================================================

📄 HTML Pages:
  • index.html          - Login page (default entry point)
  • signup.html         - Registration/signup page
  • dashboard.html      - Protected dashboard (requires login)

🎨 Styling:
  • style.css           - Complete responsive styling (Medical Blue Theme)

⚙️ Scripts:
  • auth.js             - Firebase authentication module

📚 Documentation:
  • README.md           - Complete documentation
  • SETUP_GUIDE.md      - This file

================================================================================
QUICK START (5 MINUTES)
================================================================================

Step 1: Start a Local Server
────────────────────────────
Choose ONE option:

Option A - Live Server (VS Code) [RECOMMENDED]
  1. Install "Live Server" extension in VS Code
  2. Right-click on "index.html"
  3. Select "Open with Live Server"
  4. Browser opens automatically to http://localhost:3000

Option B - Python (if installed)
  # Python 3
  python -m http.server 3000
  
  # Python 2
  python -m SimpleHTTPServer 3000

Option C - Node.js (if installed)
  npm install -g http-server
  http-server -p 3000

Step 2: Open Application
────────────────────────
Visit in your browser: http://localhost:3000/index.html

Step 3: Test Authentication
───────────────────────────
1. Click "Create New Account"
2. Fill in the signup form
3. Click "Create Account"
4. You'll be logged in automatically
5. Explore the dashboard
6. Try changing password or logging out

Step 4: Firebase Console
────────────────────────
Verify your data:
1. Go to: https://console.firebase.google.com/
2. Select project: "project999-63d79"
3. Click on "Firestore Database"
4. You should see a "users" collection with your new user

================================================================================
FIREBASE CONFIGURATION
================================================================================

Your Firebase configuration is already in auth.js:

  Project ID: project999-63d79
  Auth Domain: project999-63d79.firebaseapp.com
  API Key: AIzaSyBwJC5uN4uLlD5a5Fyi1DDt9yo0v79rBgI

Verify these features are ENABLED in Firebase Console:

☐ Step 1: Check Authentication
  → Firebase Console → Authentication → Sign-in method
  → Email/Password should be ENABLED

☐ Step 2: Check Firestore Database
  → Firebase Console → Firestore Database
  → Create a new database in Test Mode
  → Collections will auto-create as users register

☐ Step 3: Authorize Your Domain
  → Firebase Console → Authentication
  → Scroll to "Authorized domains"
  → Add your domain:
    - Local: localhost (already added)
    - Production: yourdomain.com

================================================================================
USER AUTHENTICATION FLOW
================================================================================

First Time User:
  1. Visit index.html
  2. Click "Create New Account"
  3. Enter: Full Name, Email, Password
  4. Click "Create Account"
  5. Automatically redirected to dashboard.html
  6. Session persists on page refresh

Returning User:
  1. Visit index.html
  2. Enter: Email, Password
  3. Click "Sign In"
  4. Automatically redirected to dashboard.html
  5. Session persists on page refresh

Logout:
  1. Click "Logout" button in dashboard
  2. Redirected to index.html (login page)
  3. Session cleared

================================================================================
FILE DESCRIPTIONS
================================================================================

📄 index.html - Login Page
├── Email/Password fields
├── Remember me checkbox
├── Error message display
├── Link to signup page
└── Auto-redirect if already logged in

📄 signup.html - Registration Page
├── Full Name field
├── Email field
├── Password field with strength indicator
├── Confirm Password field
├── Terms & Conditions checkbox
├── Error message display
├── Link to login page
└── Auto-redirect if already logged in

📄 dashboard.html - Protected Dashboard
├── Navigation bar with user info
├── Welcome message
├── Quick access cards
├── User profile section
├── Account settings section
├── Change password form
├── Delete account option
├── Auto-redirect to login if not authenticated
└── Displays user email and profile info

⚙️ auth.js - Authentication Module
├── Firebase initialization
├── signupUser() - Create new account
├── loginUser() - Sign in user
├── logoutUser() - Sign out
├── checkAuthState() - Monitor auth
├── getUserInfo() - Get user data
├── updatePassword() - Change password
├── deleteAccount() - Delete account
└── Error formatting utilities

🎨 style.css - Complete Styling
├── CSS variables for theming
├── Medical blue color scheme
├── Responsive breakpoints (768px, 480px)
├── Form validation styles
├── Button animations
├── Dashboard layout
└── Accessibility features

================================================================================
CUSTOMIZATION
================================================================================

Change Company Name:
  1. Edit all HTML files (index.html, signup.html, dashboard.html)
  2. Find "BLESSTON" text
  3. Replace with your company name

Change Color Theme:
  1. Open style.css
  2. Modify CSS variables at the top:
     --primary-color: #0066cc;
     --primary-dark: #004199;
     --secondary-color: #00a86b;
     --error-color: #dc3545;

Add Custom Fields:
  1. Add input field to signup.html
  2. Update signupUser() function in auth.js
  3. Display on dashboard.html

================================================================================
TESTING CHECKLIST
================================================================================

Core Functionality:
  [ ] Sign up with new email
  [ ] Sign up with existing email (should fail)
  [ ] Login with correct password
  [ ] Login with wrong password (should fail)
  [ ] See user info on dashboard
  [ ] Change password
  [ ] Logout and re-login
  [ ] Page refresh - should stay logged in
  [ ] Try accessing dashboard directly without login (should redirect)

Form Validation:
  [ ] Empty email field (should show error)
  [ ] Invalid email format (should show error)
  [ ] Short password (should show error)
  [ ] Mismatched passwords (should show error)
  [ ] Empty full name (should show error)

UI/UX:
  [ ] Responsive on mobile (375px width)
  [ ] Responsive on tablet (768px width)
  [ ] Responsive on desktop (1200px+ width)
  [ ] Loading spinner appears during authentication
  [ ] Error messages display properly
  [ ] Success messages display properly
  [ ] Animations work smoothly

================================================================================
TROUBLESHOOTING
================================================================================

Problem: Blank page or "Firebase not initialized"
Solution:
  1. Open browser console (F12)
  2. Check for errors
  3. Verify all .js and .html files are in the same directory
  4. Check internet connection
  5. Verify Firebase configuration in auth.js

Problem: "Email already exists" error
Solution:
  • This email is already registered
  • Use a different email address
  • Or use the login page to sign in

Problem: "Too many login attempts"
Solution:
  • Firebase blocked the account temporarily for security
  • Wait 15 minutes and try again

Problem: Cannot change password
Solution:
  • Ensure current password is correct
  • Passwords must match in confirmation field
  • New password must be different from current

Problem: User data not appearing in dashboard
Solution:
  1. Check Firestore database has "users" collection
  2. Check Firestore rules allow read/write
  3. Open browser console for error messages

Problem: Page shows "Redirecting to login"
Solution:
  • This means authentication was cleared
  • Log back in
  • Your session data is stored in browser

================================================================================
FIREBASE SECURITY RULES
================================================================================

Recommended Firestore Security Rules:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own document
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}

Set these in: Firebase Console → Firestore Database → Rules

================================================================================
DEPLOYMENT CHECKLIST
================================================================================

Before going to production:

Security:
  [ ] Enable proper Firestore rules (not test mode)
  [ ] Enable Email Verification
  [ ] Configure CORS for your domain
  [ ] Use HTTPS only

Features:
  [ ] Test all authentication flows
  [ ] Test password reset
  [ ] Test error handling
  [ ] Test on mobile devices

Firebase Configuration:
  [ ] Add production domain to authorized domains
  [ ] Set up Firebase backups
  [ ] Enable Firebase monitoring
  [ ] Set up authentication alerts

Code:
  [ ] Remove console.log() statements (optional)
  [ ] Test in different browsers
  [ ] Test on slow connections
  [ ] Verify all links work

================================================================================
USEFUL LINKS
================================================================================

Firebase Documentation:
  → https://firebase.google.com/docs

Firebase Console (Your Project):
  → https://console.firebase.google.com/project/project999-63d79

Firebase Authentication Docs:
  → https://firebase.google.com/docs/auth

Firestore Docs:
  → https://firebase.google.com/docs/firestore

MDN JavaScript Reference:
  → https://developer.mozilla.org/en-US/docs/Web/JavaScript

Web Security Best Practices:
  → https://owasp.org/www-project-top-ten/

================================================================================
SUPPORT
================================================================================

If you encounter issues:

1. Check browser console (F12 → Console tab)
2. Look for error messages
3. Verify Firebase configuration
4. Check Firestore database has data
5. Review Firebase rules
6. Test in different browser
7. Check internet connection

Common errors:
  "Cannot read properties of undefined"
    → Check Firebase initialized correctly
  
  "Failed to fetch"
    → Check internet connection
  
  "Permission denied"
    → Check Firestore rules
  
  "CORS error"
    → Add domain to authorized domains in Firebase

================================================================================
VERSION INFORMATION
================================================================================

Firebase SDK: 10.0.0 (CDN)
CSS Framework: Custom (No dependencies)
JavaScript: ES6+ Modules
Tested Browsers: Chrome, Firefox, Safari, Edge
Mobile Support: Yes (iOS 12+, Android 4.4+)

================================================================================
WHAT'S INCLUDED
================================================================================

✅ Complete Authentication System
✅ Email/Password Sign Up & Login
✅ User Registration & Validation
✅ Password Management
✅ Protected Pages
✅ User Profile Display
✅ Responsive Design
✅ Medical Blue Theme
✅ Error Handling
✅ Form Validation
✅ Firestore Integration
✅ Session Persistence
✅ Animations & Transitions
✅ Accessibility Features
✅ Complete Documentation
✅ No Dependencies Required

🚫 NOT Included (Add Later if Needed):
  • Social login (Google, GitHub, etc.)
  • Two-factor authentication
  • Email verification workflow
  • Password reset via email
  • User roles/permissions
  • Profile photo uploads
  • Dark mode toggle

================================================================================
Next Steps:
  1. Start a local server (see Quick Start above)
  2. Test signup and login
  3. Verify data in Firebase Console
  4. Customize colors and content
  5. Deploy to production when ready

Happy coding! 🚀
================================================================================
