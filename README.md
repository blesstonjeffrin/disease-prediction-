# BLESSTON Portal - Firebase Authentication Web Application

A complete, production-ready login-based web application built with plain HTML, CSS, and JavaScript using Firebase Authentication and Firestore. No frameworks or build tools required!

## 🎯 Features

✅ **Complete Authentication System**
- Email/Password Sign Up with validation
- Email/Password Login with error handling
- Secure Logout functionality
- Password change capability
- Account deletion feature

✅ **User Management**
- User data stored in Firestore
- User profile information display
- Session persistence across page refreshes
- Activity tracking (last login, creation date)

✅ **Security & Validation**
- Form validation (email, password strength)
- Firebase security rules
- Password strength indicator
- Protected pages (requires login)
- Automatic redirect for logged-out users

✅ **Modern UI/UX**
- Medical blue theme
- Fully responsive design (mobile, tablet, desktop)
- Professional animations
- Clean, modern interface
- Dark mode support ready

✅ **Developer-Friendly**
- Well-commented code
- Modular JavaScript
- CDN-based Firebase (no npm required)
- Easy to customize
- Works with Live Server

## 📁 Project Structure

```
pracc/
├── index.html           # Login Page
├── signup.html          # Sign Up / Registration Page
├── dashboard.html       # Protected Dashboard (After Login)
├── auth.js              # Firebase Authentication Module
├── style.css            # Complete Styling
└── README.md            # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Firebase project with Authentication enabled
- VS Code with Live Server extension (optional, for local development)

### Step 1: Verify Firebase Configuration

The Firebase configuration is already set in `auth.js`:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyBwJC5uN4uLlD5a5Fyi1DDt9yo0v79rBgI",
    authDomain: "project999-63d79.firebaseapp.com",
    projectId: "project999-63d79",
    storageBucket: "project999-63d79.firebasestorage.app",
    messagingSenderId: "372782461118",
    appId: "1:372782461118:web:eb398f19670bf33ac0aeef",
    measurementId: "G-0QEDKZZ27T"
};
```

### Step 2: Enable Authentication in Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **project999-63d79**
3. Go to **Authentication** → **Sign-in method**
4. **Enable Email/Password** provider
5. Add your domain to **Authorized domains**:
   - For local: `localhost:3000`
   - For production: `yourdomain.com`

### Step 3: Enable Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create Database**
3. Start in **Test mode** (development)
4. Choose a location
5. The database will auto-create the `users` collection

### Step 4: Run the Application

**Option A: Using Live Server (VS Code)**

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser opens to `http://localhost:3000`

**Option B: Using Python**

```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

**Option C: Using Node.js**

```bash
npm install -g http-server
http-server -p 3000
```

Then visit `http://localhost:3000/index.html` in your browser.

## 📖 File Documentation

### index.html - Login Page

**Purpose**: Allows existing users to sign in

**Features**:
- Email and password fields
- Form validation
- "Remember me" option
- Error messages
- Link to signup page
- Auto-redirect if already logged in

**Key Elements**:
- `loginForm` - Main login form
- `loginEmail` - Email input field
- `loginPassword` - Password input field
- `errorMessage` - Error display area
- `successMessage` - Success notification

### signup.html - Registration Page

**Purpose**: Allows new users to create accounts

**Features**:
- Full name input
- Email validation
- Password strength indicator
- Confirm password matching
- Terms & conditions checkbox
- Error messages
- Link to login page
- Auto-redirect if already logged in

**Key Elements**:
- `signupForm` - Main signup form
- `fullName` - User's full name
- `signupEmail` - Email input field
- `signupPassword` - Password input with strength meter
- `confirmPassword` - Password confirmation
- `strengthBar` - Visual password strength indicator

### dashboard.html - Protected Dashboard

**Purpose**: Main application page for authenticated users

**Features**:
- Navigation bar with user info
- Welcome message with user name
- Quick access cards
- User profile section
- Account settings section
- Change password form
- Delete account option
- Account information display

**Key Elements**:
- `navbar` - Top navigation bar
- `mainContent` - Main dashboard area
- `changePasswordForm` - Password update form
- `deleteAccountBtn` - Account deletion button
- User information displays

### auth.js - Authentication Module

**Purpose**: Handles all Firebase authentication logic

**Exported Functions**:

#### Authentication Functions
- `signupUser(email, password, fullName)` - Create new account
- `loginUser(email, password)` - Sign in user
- `logoutUser()` - Sign out user
- `checkAuthState(callback)` - Monitor auth state
- `getCurrentUser()` - Get current user

#### User Information
- `getUserInfo(uid)` - Fetch user data from Firestore
- `updateUserProfile(uid, updates)` - Update user info

#### Password Management
- `updatePassword(currentPassword, newPassword)` - Change password
- `sendPasswordResetEmail(email)` - Reset password
- `resetPasswordWithCode(code, newPassword)` - Confirm password reset

#### Account Management
- `deleteAccount()` - Delete user account
- `sendEmailVerification()` - Send verification email
- `isEmailVerified()` - Check if email verified

#### Utilities
- `formatErrorMessage(error)` - Format Firebase errors

### style.css - Styling

**Features**:
- Medical blue color scheme
- CSS variables for easy customization
- Responsive breakpoints (768px, 480px)
- Animations and transitions
- Accessibility features
- Dark mode ready

**Color Scheme**:
- Primary: `#0066cc` (Medical Blue)
- Secondary: `#00a86b` (Green - Success)
- Error: `#dc3545` (Red)
- Background: `#f5f7fa`

## 🔐 Security Notes

### Important Security Practices

1. **Firebase Rules** - Set up proper Firestore rules:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own document
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

2. **Never Expose Secrets** - API keys in client-side code are normal for Firebase
3. **HTTPS Only** - Always use HTTPS in production
4. **Password Requirements** - Minimum 6 characters (configurable)
5. **Email Verification** - Consider implementing email verification

## 🎨 Customization Guide

### Change Color Theme

Edit `style.css` CSS variables:

```css
:root {
    --primary-color: #0066cc;      /* Change this to your color */
    --primary-dark: #004199;
    --primary-light: #e6f0ff;
}
```

### Customize Company Name

1. Change "BLESSTON" text in HTML files:
   - `index.html` - `.logo` element
   - `signup.html` - `.logo` element
   - `dashboard.html` - `.navbar-logo` element

2. Update page titles

### Add More User Fields

1. Update signup form in `signup.html`
2. Modify `signupUser()` in `auth.js` to store additional fields
3. Display on dashboard

Example:
```javascript
await db.collection('users').doc(user.uid).set({
    uid: user.uid,
    email: email,
    fullName: fullName,
    phone: phone,          // Add new field
    createdAt: new Date(),
});
```

## 🧪 Testing

### Test Accounts

1. Create test account via signup page
2. Use credentials to login
3. Test password change functionality
4. Test logout and login persistence

### Test Scenarios

- [ ] Sign up with new email
- [ ] Sign up with existing email (should fail)
- [ ] Login with correct credentials
- [ ] Login with wrong password (should fail)
- [ ] Page refresh - should stay logged in
- [ ] Change password - should log out and require new password
- [ ] Logout - should redirect to login page
- [ ] Try accessing dashboard without login - should redirect to login

## 🐛 Troubleshooting

### Issue: "Auth module not loading"

**Solution**: Check browser console (F12) for errors. Ensure Firebase CDN scripts load correctly.

### Issue: "Email already exists" error during signup

**Solution**: This email is already registered. Try another email or use login.

### Issue: "Too many login attempts"

**Solution**: Firebase locks account temporarily. Wait 15 minutes and try again.

### Issue: "Network error" message

**Solution**: Check internet connection. Ensure Firebase domain is authorized.

### Issue: Page shows blank

**Solution**: 
1. Check browser console for JavaScript errors
2. Verify all files are in the same directory
3. Check Firebase configuration is correct

## 📝 Form Validation

### Email Validation
- Must be valid email format
- Cannot be empty

### Password Validation
- Minimum 6 characters
- Strong password indicator on signup page

### Full Name Validation
- Minimum 2 characters
- Cannot be empty

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📚 API Reference

### Firestore Database Structure

```
/users/{uid}
  ├── uid (string)
  ├── email (string)
  ├── fullName (string)
  ├── createdAt (timestamp)
  ├── lastLogin (timestamp)
  └── emailVerified (boolean)
```

### Firebase Authentication Error Codes

| Code | Message |
|------|---------|
| `auth/email-already-in-use` | Email already registered |
| `auth/weak-password` | Password too weak |
| `auth/user-not-found` | No account with this email |
| `auth/wrong-password` | Incorrect password |
| `auth/too-many-requests` | Too many login attempts |

## 🔄 User Flow

```
START
  ↓
Is user logged in? 
  ├─ YES → Redirect to dashboard.html
  └─ NO → Show index.html (login page)
  ↓
User clicks "Create New Account"
  ↓
Show signup.html (registration page)
  ↓
User fills form and clicks "Create Account"
  ↓
Firebase creates account
  ↓
User auto-logged in
  ↓
Redirect to dashboard.html
  ↓
Dashboard shows user info and options
  ↓
User clicks Logout
  ↓
User redirected to index.html (login page)
```

## 📦 Dependencies

- **Firebase 10.0.0 (CDN)**
  - firebase-app.js
  - firebase-auth.js
  - firebase-firestore.js

All loaded via CDN - no npm installation required!

## 💡 Best Practices Implemented

✅ Separation of concerns (HTML, CSS, JS)
✅ Modular authentication module
✅ Error handling and user feedback
✅ Form validation on client-side
✅ Responsive design
✅ Accessibility features
✅ Security best practices
✅ Code comments and documentation
✅ Smooth animations and transitions
✅ Loading states for async operations

## 🚀 Production Deployment

Before deploying to production:

1. **Change Firebase Rules** - Don't use test mode in production
2. **Enable Email Verification** - Verify user emails
3. **Set up CORS** - Configure allowed domains
4. **Add reCAPTCHA** - Prevent bot registrations
5. **SSL Certificate** - Use HTTPS (required by most hosts)
6. **Backup** - Regular Firestore backups
7. **Monitoring** - Set up Firebase alerts

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues:
1. Check browser console (F12)
2. Verify Firebase configuration
3. Check Firebase rules
4. Review error messages
5. Check Firestore has correct structure

## 📞 Contact

For questions about the code, refer to:
- Firebase Documentation: https://firebase.google.com/docs
- JavaScript MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

**Last Updated**: 2024
**Version**: 1.0.0
