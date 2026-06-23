# 🚀 Complete Setup Guide for AI Electronics Store

This guide will walk you through every step to get your AI-powered electronics store up and running.

## 📋 Table of Contents

1. [Firebase Setup](#firebase-setup)
2. [Database Configuration](#database-configuration)
3. [Adding Sample Products](#adding-sample-products)
4. [Making Yourself Admin](#making-yourself-admin)
5. [Testing the Application](#testing-the-application)

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `electronics-store` (or your choice)
4. **Disable** Google Analytics (optional)
5. Click **"Create project"**
6. Wait for project to be created

### Step 2: Enable Authentication

1. In the left sidebar, click **"Authentication"**
2. Click **"Get started"**
3. Click **"Sign-in method"** tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle **Enable** switch
   - Click **"Save"**
5. Enable **Google**:
   - Click on "Google"
   - Toggle **Enable** switch
   - Enter your project support email
   - Click **"Save"**

### Step 3: Create Firestore Database

1. In the left sidebar, click **"Firestore Database"**
2. Click **"Create database"**
3. Select **"Start in test mode"** (we'll update rules later)
4. Choose your location (select closest to your target users):
   - For India: `asia-south1` or `asia-southeast1`
5. Click **"Enable"**

### Step 4: Enable Storage

1. In the left sidebar, click **"Storage"**
2. Click **"Get started"**
3. Click **"Next"** (keep default rules for now)
4. Choose same location as Firestore
5. Click **"Done"**

### Step 5: Get Firebase Configuration

1. Click the **gear icon** ⚙️ next to "Project Overview"
2. Click **"Project settings"**
3. Scroll down to **"Your apps"**
4. Click the **</>** (Web) icon
5. Register your app:
   - App nickname: `electronics-web`
   - Check **"Also set up Firebase Hosting"**
   - Click **"Register app"**
6. **Copy the configuration object**

Your config will look like:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "electronics-store-....firebaseapp.com",
  projectId: "electronics-store-...",
  storageBucket: "electronics-store-....appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:..."
};
```

### Step 6: Get Service Account Key

1. Still in **Project Settings**
2. Click **"Service accounts"** tab
3. Click **"Generate new private key"**
4. Click **"Generate key"** in the dialog
5. A JSON file will download - **keep this secure!**

---

## ⚙️ Database Configuration

### Step 1: Create `.env` File

In your project root, create `.env`:

```bash
# Copy from Firebase Web Config
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=electronics-store-....firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=electronics-store-...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=electronics-store-....appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
NEXT_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:...

# Open the downloaded service account JSON file
# Minify it to a single line (remove line breaks)
# Paste here:
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}

# Get from https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-proj-...
```

### Step 2: Format Service Account Key

The service account key needs to be on a single line:

**Original JSON (service-account.json):**
```json
{
  "type": "service_account",
  "project_id": "your-project",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  ...
}
```

**Minified (for .env):**
```
{"type":"service_account","project_id":"your-project",...}
```

**Quick minify methods:**
- **Online**: Use [jsonformatter.org](https://jsonformatter.org/json-minifier)
- **VS Code**: Select all → Command Palette → "Join Lines"
- **Terminal**: `cat service-account.json | jq -c`

---

## 📦 Adding Sample Products

### Option 1: Using Admin Panel (Recommended)

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Sign up for an account** at http://localhost:3000/signup

3. **Make yourself admin** (see next section)

4. **Go to Admin Panel** at http://localhost:3000/admin

5. **Click "Add Product"** and fill in details

### Option 2: Using Firestore Console

1. Go to Firebase Console → Firestore Database
2. Click **"Start collection"**
3. Collection ID: `products`
4. Click **"Next"**
5. Add a document with auto-generated ID
6. Add these fields:

#### Example Laptop Product

```javascript
{
  name: "MacBook Pro 14 M3",
  brand: "Apple",
  category: "laptop",
  price: 199900,
  originalPrice: 219900,
  description: "14-inch MacBook Pro with M3 Pro chip for professionals. Features stunning Liquid Retina XDR display, up to 18 hours battery life, and incredible performance for video editing, 3D rendering, and development.",
  images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"],
  inStock: true,
  rating: 4.8,
  reviewCount: 234,
  specs: {
    processor: "Apple M3 Pro 11-core",
    ram: "16GB Unified Memory",
    storage: "512GB SSD",
    display: "14.2-inch Liquid Retina XDR",
    battery: "Up to 18 hours",
    graphics: "14-core GPU",
    weight: "1.55 kg"
  },
  createdAt: "2024-01-15T00:00:00.000Z",
  updatedAt: "2024-01-15T00:00:00.000Z"
}
```

#### Example Phone Product

```javascript
{
  name: "iPhone 15 Pro",
  brand: "Apple",
  category: "phone",
  price: 134900,
  originalPrice: 139900,
  description: "iPhone 15 Pro with A17 Pro chip, titanium design, and advanced camera system. Features ProMotion display, Action button, and USB-C.",
  images: ["https://images.unsplash.com/photo-1696446702811-1293b7e56d7e?w=800"],
  inStock: true,
  rating: 4.9,
  reviewCount: 567,
  specs: {
    processor: "A17 Pro chip",
    ram: "8GB",
    storage: "256GB",
    display: "6.1-inch Super Retina XDR",
    camera: "48MP Main, 12MP Ultra Wide, 12MP Telephoto",
    battery: "Up to 23 hours video playback",
    screenSize: "6.1 inches"
  },
  createdAt: "2024-01-15T00:00:00.000Z",
  updatedAt: "2024-01-15T00:00:00.000Z"
}
```

### Sample Product Ideas

Add 5-10 products across categories:

**Laptops:**
- MacBook Pro 14 M3 - ₹199,900
- Dell XPS 15 - ₹134,990
- HP Pavilion Gaming - ₹74,990
- Lenovo ThinkPad X1 - ₹159,900
- ASUS ROG Strix G15 - ₹124,990

**Phones:**
- iPhone 15 Pro - ₹134,900
- Samsung Galaxy S24 Ultra - ₹129,999
- Google Pixel 8 Pro - ₹106,999
- OnePlus 12 - ₹64,999

**Tablets:**
- iPad Pro 12.9 - ₹112,900
- Samsung Galaxy Tab S9 - ₹79,999

---

## 👨‍💼 Making Yourself Admin

### Step 1: Sign Up

1. Go to http://localhost:3000/signup
2. Create an account with your email
3. Verify you can log in

### Step 2: Find Your User ID

**Method 1: Firebase Console**
1. Go to Firebase Console → Firestore Database
2. Open the `users` collection
3. Find your user document
4. Note the document ID (this is your User ID)

**Method 2: Browser Console**
1. Log in to the app
2. Open browser DevTools (F12)
3. Go to Console tab
4. Type: `firebase.auth().currentUser.uid`
5. Copy the UID

### Step 3: Set Admin Flag

1. In Firestore Console, open your user document
2. Click **"Edit field"** on `isAdmin`
3. Change `false` to `true`
4. Click **"Update"**

### Step 4: Verify Admin Access

1. Refresh the app
2. You should see **"Admin"** button in navbar
3. Click it to access the admin panel

---

## 🧪 Testing the Application

### Test 1: User Authentication

✅ **Sign Up**
- Navigate to `/signup`
- Create account with email/password
- Verify redirect to home page
- Check user appears in Firestore `users` collection

✅ **Sign In**
- Sign out
- Navigate to `/login`
- Sign in with credentials
- Verify successful login

✅ **Google Sign In**
- Click "Sign in with Google"
- Verify Google OAuth flow
- Check user created in Firestore

### Test 2: Product Browsing

✅ **Home Page**
- View all products
- Filter by category
- Verify images load correctly
- Check prices display properly

✅ **Product Details**
- Click on a product
- View specifications
- Check "Add to Cart" works

### Test 3: Shopping Cart

✅ **Add to Cart**
- Add multiple products
- Verify cart counter updates
- Check quantities work

✅ **Cart Page**
- Navigate to `/cart`
- Increase/decrease quantities
- Remove items
- Verify total calculations

### Test 4: AI Assistant

✅ **Basic Chat**
- Navigate to `/ai-assistant`
- Send a simple message: "Hello"
- Verify AI responds

✅ **Product Recommendation**
- Ask: "Which laptop is best for video editing under ₹80,000?"
- Verify AI:
  - Suggests relevant products
  - Compares specifications
  - Considers budget
  - Provides reasoning

✅ **Product Comparison**
- Ask: "Compare MacBook Pro and Dell XPS"
- Verify AI:
  - Lists both products
  - Compares specs side-by-side
  - Highlights differences
  - Makes recommendation

### Test 5: Admin Panel

✅ **Access Control**
- Sign in as non-admin → should NOT see Admin button
- Sign in as admin → should see Admin button

✅ **Add Product**
- Click "Add Product"
- Fill in all fields
- Upload an image
- Submit form
- Verify product appears in list and Firestore

✅ **Edit Product**
- Click edit icon on a product
- Modify details
- Save changes
- Verify updates in Firestore

✅ **Delete Product**
- Click delete icon
- Confirm deletion
- Verify removed from list and Firestore

---

## 🔒 Production Security Rules

Before deploying, update your Firebase security rules:

### Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isSignedIn() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // Products collection
    match /products/{productId} {
      allow read: if true;  // Anyone can read
      allow create, update, delete: if isAdmin();  // Only admins can write
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isSignedIn();  // Signed-in users can read
      allow create: if isSignedIn() && request.auth.uid == userId;  // Users can create their own doc
      allow update: if isSignedIn() && 
        (request.auth.uid == userId || isAdmin());  // Users can update their own, admins can update any
      allow delete: if isAdmin();  // Only admins can delete
    }
  }
}
```

### Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{imageId} {
      allow read: if true;  // Anyone can read product images
      allow write: if request.auth != null;  // Only authenticated users can upload
    }
  }
}
```

---

## 🚀 Ready to Deploy!

Once all tests pass, you're ready to deploy:

1. Push code to GitHub
2. Deploy to Vercel
3. Add environment variables in Vercel
4. Update Firebase authorized domains
5. Test production deployment

Refer to the main README.md for deployment instructions.

---

## 💡 Tips & Best Practices

### Development
- Keep `.env` file secure - never commit to Git
- Use test products during development
- Test with different user accounts

### Firebase
- Monitor usage in Firebase Console
- Set up billing alerts
- Backup Firestore data regularly

### AI Assistant
- Monitor OpenAI API usage
- Set spending limits in OpenAI dashboard
- Cache common queries to reduce costs

### Performance
- Optimize images before upload
- Use lazy loading for product images
- Implement pagination for large catalogs

---

## ❓ Common Issues

### "Permission denied" in Firestore
- Check security rules
- Verify user is authenticated
- For admin actions, verify isAdmin flag

### AI Assistant not working
- Check OpenAI API key is valid
- Verify API has credits
- Check browser console for errors

### Images not loading
- Verify Storage is enabled
- Check CORS settings
- Confirm image URLs are correct

### Can't access Admin panel
- Verify isAdmin flag is set to true
- Clear browser cache
- Check authentication state

---

**Need help? Create an issue on GitHub!**
