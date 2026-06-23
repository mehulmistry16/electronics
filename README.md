# 🛒 AI-Enhanced Electronics E-Commerce Store

A full-stack e-commerce platform for electronics with AI-powered product recommendations built with Next.js, Firebase, and Vercel AI SDK.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Firebase](https://img.shields.io/badge/Firebase-10-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Features

### 🤖 AI Shopping Assistant
- **Smart Product Recommendations** - AI analyzes product specs and suggests best matches
- **Natural Language Queries** - Ask questions like "Which laptop is best for video editing under ₹80,000?"
- **Streaming Responses** - Real-time AI responses with detailed reasoning
- **Product Comparison** - Compare multiple products based on specs, price, and features

### 🛍️ E-Commerce Features
- **Product Catalog** - Browse electronics by category (Laptops, Phones, Tablets, Accessories)
- **Advanced Search & Filters** - Find products quickly with category filters
- **Shopping Cart** - Add to cart with quantity management
- **User Authentication** - Email/password and Google Sign-In via Firebase Auth
- **Responsive Design** - Works seamlessly on desktop and mobile devices

### 👨‍💼 Admin Panel
- **Product Management** - Add, edit, and delete products
- **Image Upload** - Direct Firebase Storage integration
- **Inventory Management** - Track stock status
- **Spec Management** - Manage detailed product specifications

## 🏗️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Backend**: Next.js API Routes
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Storage**: Firebase Storage
- **AI**: Vercel AI SDK + OpenAI GPT-4
- **State Management**: Zustand
- **Deployment**: Vercel

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A Firebase project ([Create one here](https://console.firebase.google.com/))
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- Git installed

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd electronics
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

#### Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Follow the setup wizard

#### Enable Authentication
1. In Firebase Console → Authentication → Sign-in method
2. Enable **Email/Password**
3. Enable **Google** sign-in

#### Create Firestore Database
1. In Firebase Console → Firestore Database
2. Click "Create Database"
3. Start in **Test Mode** (we'll set up rules later)
4. Choose a location close to your users

#### Enable Storage
1. In Firebase Console → Storage
2. Click "Get Started"
3. Start in **Test Mode**

#### Get Firebase Configuration
1. In Firebase Console → Project Settings → General
2. Scroll to "Your apps" → Web app
3. If no app exists, click "Add app" and register a web app
4. Copy the configuration object

### 4. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
# Firebase Client Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin (for API routes)
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"..."}

# OpenAI API Key
OPENAI_API_KEY=sk-your_openai_key_here
```

#### Getting Firebase Service Account Key:
1. Firebase Console → Project Settings → Service Accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Minify it to a single line and paste in `.env`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Setting Up Firestore Database

### Create Collections

You'll need to create these Firestore collections:

#### 1. `products` Collection

Create sample products with this structure:

```json
{
  "name": "MacBook Pro 14 M3",
  "brand": "Apple",
  "category": "laptop",
  "price": 199900,
  "originalPrice": 219900,
  "description": "Powerful laptop for professionals...",
  "images": ["https://..."],
  "inStock": true,
  "rating": 4.8,
  "reviewCount": 150,
  "specs": {
    "processor": "Apple M3 Pro",
    "ram": "16GB",
    "storage": "512GB SSD",
    "display": "14.2-inch Liquid Retina XDR",
    "battery": "Up to 18 hours"
  },
  "createdAt": "2024-01-15T00:00:00Z",
  "updatedAt": "2024-01-15T00:00:00Z"
}
```

#### 2. `users` Collection

User documents are auto-created on signup with this structure:

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "isAdmin": false,
  "createdAt": "2024-01-15T00:00:00Z"
}
```

### Set Up Admin User

After signing up, make yourself an admin:

1. Go to Firestore Console
2. Find your user in the `users` collection
3. Edit the document and set `isAdmin: true`

### Firestore Security Rules (Production)

Update your Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products - read by all, write by admin only
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // Users - users can read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

## 🎨 Project Structure

```
electronics/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── chat/         # AI assistant endpoint
│   │   ├── products/     # Product CRUD
│   │   └── upload/       # Image upload
│   ├── admin/            # Admin dashboard
│   ├── ai-assistant/     # AI chat interface
│   ├── cart/             # Shopping cart
│   ├── login/            # Authentication
│   └── signup/
├── components/            # React components
│   ├── ChatInterface.tsx
│   ├── ProductCard.tsx
│   ├── Navbar.tsx
│   └── AuthProvider.tsx
├── lib/                   # Utility functions
│   ├── firebase.ts       # Firebase client config
│   └── firebase-admin.ts # Firebase admin config
├── store/                 # Zustand state management
│   ├── useAuthStore.ts
│   └── useCartStore.ts
└── types/                 # TypeScript definitions
    └── product.ts
```

## 🚢 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Add environment variables from your `.env` file
5. Click "Deploy"

### 3. Update Firebase Settings

After deployment:
1. Add your Vercel domain to Firebase authorized domains
2. Go to Firebase Console → Authentication → Settings → Authorized domains
3. Add your Vercel URL (e.g., `your-app.vercel.app`)

## 🎯 Usage Guide

### For Customers

1. **Browse Products** - Explore products by category
2. **Use AI Assistant** - Click "AI Assistant" and ask questions
3. **Add to Cart** - Click cart icon on product cards
4. **Checkout** - Review cart and proceed to checkout

### For Admins

1. **Sign in** - Use an account with `isAdmin: true`
2. **Access Admin Panel** - Click "Admin" in navbar
3. **Add Products** - Click "Add Product" button
4. **Upload Images** - Use the upload button in the form
5. **Manage Inventory** - Edit or delete products as needed

## 📱 Features Demo

### AI Assistant Examples

**Query 1:**
```
Which laptop is best for video editing under ₹80,000?
```

**AI Response:**
```
Based on the products available, I recommend the Dell XPS 15 
for video editing under ₹80,000. Here's why:

1. Powerful Intel Core i7 processor for rendering
2. 16GB RAM - sufficient for timeline editing
3. NVIDIA RTX 3050 graphics - handles 4K editing
4. 15.6" FHD display with good color accuracy
5. Priced at ₹79,990 - within your budget

Alternative: HP Pavilion Gaming at ₹74,990 offers 
similar specs with slightly lower display quality.
```

## 🔧 Troubleshooting

### Firebase Connection Issues
- Check if environment variables are correctly set
- Ensure Firebase project has correct configurations
- Verify API keys are valid

### AI Assistant Not Working
- Verify OpenAI API key is valid and has credits
- Check API endpoint in `/app/api/chat/route.ts`
- Review browser console for errors

### Image Upload Failing
- Check Firebase Storage rules
- Ensure storage bucket name is correct
- Verify file size limits

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Firebase for backend infrastructure
- Vercel for AI SDK and hosting
- OpenAI for GPT-4 API

---

**Built with ❤️ using Next.js, Firebase, and AI**
