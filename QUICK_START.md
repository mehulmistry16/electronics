# ⚡ Quick Start Guide - Get Running in 10 Minutes!

This guide will get your AI Electronics Store running locally as fast as possible.

---

## 🎯 Prerequisites Checklist

Before starting, make sure you have:

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn installed
- [ ] A Firebase account (free)
- [ ] An OpenAI API key (required for AI features)
- [ ] 10-15 minutes of time

---

## 🚀 Step 1: Clone & Install (2 minutes)

```bash
# Clone the repository
git clone <your-repo-url>
cd electronics

# Install dependencies
npm install
```

Wait for installation to complete (~1-2 minutes).

---

## 🔥 Step 2: Firebase Setup (4 minutes)

### Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click **"Add project"**
3. Name: `electronics-store`
4. Disable Analytics (faster setup)
5. Click **"Create project"**

### Enable Authentication

1. Left sidebar → **Authentication** → **Get started**
2. **Sign-in method** tab
3. Enable **Email/Password** → Save
4. Enable **Google** → Add support email → Save

### Create Firestore

1. Left sidebar → **Firestore Database** → **Create database**
2. Select **"Start in test mode"**
3. Choose location (closest to you)
4. Click **Enable**

### Enable Storage

1. Left sidebar → **Storage** → **Get started**
2. Click through with defaults
3. Choose same location as Firestore

### Get Configuration

1. Click gear icon ⚙️ → **Project settings**
2. Scroll to **"Your apps"**
3. Click **</>** (Web icon)
4. Register app: name it `electronics-web`
5. **Copy the config object**

### Get Service Account

1. Still in Project Settings → **Service accounts** tab
2. Click **"Generate new private key"**
3. Save the JSON file securely

---

## ⚙️ Step 3: Environment Setup (2 minutes)

Create `.env` file in project root:

```bash
# Copy example file
cp .env.example .env
```

Edit `.env` and paste your values:

```env
# From Firebase Web Config
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=electronics-store-xxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=electronics-store-xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=electronics-store-xxx.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:...

# From Service Account JSON (minify to one line)
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}

# Get from https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-proj-...
```

**Important**: Minify the service account JSON to one line!

**Quick minify**: Open the JSON file, select all, and remove line breaks.

---

## 🎮 Step 4: Run the App! (1 minute)

```bash
npm run dev
```

Open http://localhost:3000

You should see the home page! 🎉

---

## 👤 Step 5: Create Account & Add Products (3 minutes)

### Sign Up

1. Go to http://localhost:3000/signup
2. Create an account
3. You'll be signed in automatically

### Make Yourself Admin

**Option A: Firebase Console**
1. Go to Firebase Console → Firestore
2. Open `users` collection
3. Find your user document
4. Edit field `isAdmin` → Set to `true`

**Option B: Copy Your UID**
1. Open browser console (F12)
2. Paste: `firebase.auth().currentUser.uid`
3. Go to Firestore → `users` → find that UID
4. Set `isAdmin: true`

### Add Your First Product

1. Refresh the page
2. Click **"Admin"** in navbar
3. Click **"Add Product"**
4. Fill in:
   - Name: "MacBook Pro 14"
   - Brand: "Apple"
   - Category: Laptop
   - Price: 199900
   - Description: "Powerful laptop for professionals"
   - Processor: "M3 Pro"
   - RAM: "16GB"
   - Storage: "512GB SSD"
5. Toggle "In Stock" to on
6. Click **"Add Product"**

Done! Your first product is live! 🎊

---

## ✅ Verify Everything Works

### Test Authentication
- [ ] Sign out
- [ ] Sign in with your credentials
- [ ] Try Google Sign-In

### Test Shopping
- [ ] Browse products on home page
- [ ] Click a product to view details
- [ ] Add to cart
- [ ] Go to cart page
- [ ] Update quantities

### Test AI Assistant
- [ ] Go to AI Assistant page
- [ ] Type: "Hello"
- [ ] Ask: "Show me all laptops"
- [ ] Check AI response

### Test Admin
- [ ] Access Admin panel
- [ ] Edit your product
- [ ] Try uploading an image
- [ ] Add another product

---

## 🎯 Quick Add Sample Products

Instead of manually adding products, import sample data:

### Method 1: Copy from sample-products.json

1. Open `sample-products.json` in project root
2. Go to Firebase Console → Firestore
3. For each product:
   - Click "Add document"
   - Use auto-generated ID
   - Paste product data

### Method 2: Use Firebase CLI

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Import data (create import script if needed)
```

---

## 🎨 Customize Your Store

### Change Store Name

Edit `components/Navbar.tsx`:
```typescript
<span className="text-xl font-bold text-gray-900">
  YourStoreName  {/* Change this */}
</span>
```

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-color',
    700: '#your-color',
  },
}
```

### Change Homepage Text

Edit `app/page.tsx`:
```typescript
<h1 className="text-5xl font-bold mb-4">
  Your Custom Heading
</h1>
```

---

## 🐛 Common Issues & Fixes

### "Permission denied" in Firestore

**Fix**: Check Firestore rules are in test mode:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

### AI Assistant not working

**Fix 1**: Verify OpenAI API key
- Check it starts with `sk-proj-`
- Verify it's active at platform.openai.com

**Fix 2**: Check you have credits
- Go to OpenAI dashboard
- Verify billing is set up

### Images not loading

**Fix**: Check image URLs are valid
- Use https:// URLs
- Try placeholder: `https://via.placeholder.com/400`

### "Module not found" errors

**Fix**: Reinstall dependencies
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Port 3000 already in use

**Fix**: Use different port
```bash
PORT=3001 npm run dev
```

---

## 📱 Test on Mobile

1. Find your local IP:
   ```bash
   # Mac/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. Update Firebase authorized domains:
   - Firebase Console → Authentication → Settings
   - Add: `your-ip:3000`

3. Open on phone:
   - Connect to same WiFi
   - Visit: `http://your-ip:3000`

---

## 🚀 Next Steps

Now that you're running:

1. **Add More Products** - Populate your catalog
2. **Customize Design** - Make it yours
3. **Test AI Assistant** - Ask different questions
4. **Read Full Docs** - Check README.md for details
5. **Deploy to Vercel** - See DEPLOYMENT.md

---

## 💡 Pro Tips

### Development Workflow

```bash
# Terminal 1: Run dev server
npm run dev

# Terminal 2: Watch for errors
npm run lint
```

### Quick Product Add

Create a script to bulk add products:

```typescript
// scripts/add-products.ts
import { db } from './lib/firebase-admin';
import products from './sample-products.json';

async function addProducts() {
  for (const product of products) {
    await db.collection('products').add(product);
  }
}

addProducts();
```

### Hot Reload

Next.js automatically reloads on file changes. Just save and see changes instantly!

### Database Viewer

Use Firebase Console or install:
```bash
npm install -g firebase-admin
```

---

## 🎉 Success!

You should now have:

✅ Local development server running
✅ Firebase configured
✅ Admin account created
✅ At least one product added
✅ All features working

**Total time**: ~10 minutes

---

## 📞 Need Help?

**Check these first:**
1. Console errors (F12 in browser)
2. Terminal errors
3. Firebase Console for data
4. Environment variables are set

**Still stuck?**
- Read detailed SETUP_GUIDE.md
- Check GitHub issues
- Review Firebase logs

---

## 🎯 What's Next?

### For Learning
- Read the code in `components/`
- Study the API routes in `app/api/`
- Understand Firebase integration in `lib/`

### For Production
- Follow DEPLOYMENT.md
- Set up production Firebase rules
- Configure monitoring

### For Features
- Add payment integration
- Implement order system
- Add product reviews
- Create mobile app

---

**Happy Coding! 🚀**

Remember: If something doesn't work, check:
1. Environment variables
2. Firebase configuration
3. Console errors
4. Network tab in DevTools

**You've got this!** 💪
