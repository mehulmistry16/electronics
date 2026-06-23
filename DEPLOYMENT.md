# 🚀 Deployment Guide - Vercel

Complete guide to deploy your AI Electronics Store to Vercel.

## Prerequisites

- ✅ Project working locally
- ✅ Firebase configured
- ✅ GitHub account
- ✅ Vercel account ([Sign up free](https://vercel.com/signup))

---

## Step 1: Prepare for Deployment

### 1.1 Test Production Build Locally

```bash
npm run build
npm start
```

Visit http://localhost:3000 and verify everything works.

### 1.2 Update Next.js Config

Ensure `next.config.mjs` has proper image domains:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'firebasestorage.googleapis.com',
      'lh3.googleusercontent.com',  // For Google profile images
      'images.unsplash.com',         // If using Unsplash
    ],
  },
};

export default nextConfig;
```

### 1.3 Verify Environment Variables

Create a checklist of your `.env` variables:

```bash
# Firebase Client
✓ NEXT_PUBLIC_FIREBASE_API_KEY
✓ NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
✓ NEXT_PUBLIC_FIREBASE_PROJECT_ID
✓ NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
✓ NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
✓ NEXT_PUBLIC_FIREBASE_APP_ID

# Firebase Server
✓ FIREBASE_SERVICE_ACCOUNT_KEY

# OpenAI
✓ OPENAI_API_KEY
```

---

## Step 2: Push to GitHub

### 2.1 Initialize Git (if not done)

```bash
git init
```

### 2.2 Create `.gitignore`

Verify `.gitignore` contains:

```
node_modules/
.next/
.env
.env.local
.vercel
```

### 2.3 Commit and Push

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: AI Electronics Store"

# Create GitHub repo first, then:
git remote add origin https://github.com/YOUR_USERNAME/electronics-store.git

# Push
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Vercel

### 3.1 Import Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Click **"Import"** next to your GitHub repository
4. If you don't see it:
   - Click **"Adjust GitHub App Permissions"**
   - Grant access to your repository

### 3.2 Configure Project

**Framework Preset:** Next.js (should auto-detect)

**Root Directory:** `./` (leave default)

**Build Command:** `npm run build` (default)

**Output Directory:** `.next` (default)

**Install Command:** `npm install` (default)

### 3.3 Add Environment Variables

Click **"Environment Variables"** section:

Add each variable from your `.env` file:

```
Name: NEXT_PUBLIC_FIREBASE_API_KEY
Value: AIza...
```

**Important:**
- Add ALL variables from your `.env` file
- For `FIREBASE_SERVICE_ACCOUNT_KEY`, paste the entire minified JSON
- Click "Add" after each variable

### 3.4 Deploy

1. Click **"Deploy"**
2. Wait for build to complete (2-5 minutes)
3. Once done, click **"Visit"** to see your live site!

---

## Step 4: Configure Firebase for Production

### 4.1 Add Vercel Domain to Authorized Domains

1. Copy your Vercel URL (e.g., `electronics-store-abc123.vercel.app`)
2. Go to **Firebase Console** → **Authentication** → **Settings**
3. Scroll to **"Authorized domains"**
4. Click **"Add domain"**
5. Paste your Vercel URL (without `https://`)
6. Click **"Add"**

### 4.2 Update CORS for Firebase Storage

1. Install Google Cloud SDK or use Cloud Shell
2. Create `cors.json`:

```json
[
  {
    "origin": ["https://your-app.vercel.app"],
    "method": ["GET", "HEAD", "PUT", "POST", "DELETE"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type"]
  }
]
```

3. Run:
```bash
gsutil cors set cors.json gs://your-project.appspot.com
```

### 4.3 Update Firestore & Storage Rules

In Firebase Console, update rules for production (see SETUP_GUIDE.md).

---

## Step 5: Test Production Deployment

### 5.1 Functionality Checklist

Test all features on your live URL:

✅ **Home Page**
- Products load correctly
- Images display
- Category filters work

✅ **Authentication**
- Sign up with email
- Sign in with email
- Google Sign-In works
- Sign out works

✅ **Shopping Cart**
- Add to cart
- Update quantities
- Remove items
- Cart persists on refresh

✅ **AI Assistant**
- Chat interface loads
- Can send messages
- Receives AI responses
- Product recommendations work

✅ **Admin Panel** (if admin user)
- Can access `/admin`
- Can add products
- Image upload works
- Can edit/delete products

### 5.2 Check Performance

1. Open Chrome DevTools
2. Go to "Lighthouse" tab
3. Run audit
4. Target scores:
   - Performance: 80+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 90+

---

## Step 6: Custom Domain (Optional)

### 6.1 Purchase Domain

Buy a domain from:
- [Namecheap](https://www.namecheap.com)
- [GoDaddy](https://www.godaddy.com)
- [Google Domains](https://domains.google)

### 6.2 Add to Vercel

1. In Vercel Dashboard → Your Project → **Settings** → **Domains**
2. Enter your domain (e.g., `myelectronicsstore.com`)
3. Click **"Add"**

### 6.3 Configure DNS

Vercel will show DNS records to add:

**For root domain:**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

Add these in your domain registrar's DNS settings.

### 6.4 Update Firebase

1. Add custom domain to Firebase Authorized Domains
2. Update CORS configuration with new domain

---

## Step 7: Post-Deployment Setup

### 7.1 Set Up Analytics

**Vercel Analytics:**
```bash
npm install @vercel/analytics
```

In `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

**Firebase Analytics:**
In Firebase Console → Analytics → Enable

### 7.2 Configure Error Monitoring

Consider adding:
- [Sentry](https://sentry.io)
- [LogRocket](https://logrocket.com)

### 7.3 Set Up Continuous Deployment

Vercel automatically:
- Deploys on every push to `main`
- Creates preview deployments for PRs
- Runs builds before deploying

To customize:
1. Create `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

---

## Step 8: Monitoring & Maintenance

### 8.1 Monitor Costs

**Firebase:**
- Go to Firebase Console → Usage and Billing
- Set budget alerts
- Monitor Firestore reads/writes
- Track Storage usage
- Watch Auth users

**OpenAI:**
- Go to OpenAI Dashboard → Usage
- Set spending limits
- Monitor API calls
- Review costs daily

**Vercel:**
- Check Vercel Dashboard → Usage
- Monitor bandwidth
- Track build minutes

### 8.2 Performance Monitoring

**Vercel Analytics:**
- Real User Monitoring (RUM)
- Web Vitals tracking
- Page load speeds

**Firebase Performance:**
- Enable in Firebase Console
- Track API response times
- Monitor client-side performance

### 8.3 Set Up Backup Strategy

**Firestore Backup:**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Export Firestore
firebase firestore:export gs://your-bucket/backups/$(date +%Y%m%d)
```

Schedule weekly backups using GitHub Actions or Cloud Scheduler.

---

## Step 9: SEO Optimization

### 9.1 Update Metadata

In `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'ElectroStore - AI-Powered Electronics Shopping',
  description: 'Shop the latest electronics with AI recommendations. Compare products, get expert advice, and find the best deals on laptops, phones, and more.',
  keywords: 'electronics, laptops, phones, AI shopping, product comparison',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'ElectroStore',
    description: 'AI-Powered Electronics Shopping',
    url: 'https://your-domain.com',
    siteName: 'ElectroStore',
    images: ['/og-image.png'],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ElectroStore',
    description: 'AI-Powered Electronics Shopping',
    images: ['/twitter-image.png'],
  },
};
```

### 9.2 Add Sitemap

Create `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://your-domain.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://your-domain.com/ai-assistant',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Add more pages
  ];
}
```

### 9.3 Add Robots.txt

Create `app/robots.ts`:

```typescript
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api'],
    },
    sitemap: 'https://your-domain.com/sitemap.xml',
  };
}
```

---

## Troubleshooting

### Build Fails on Vercel

**Error: "Module not found"**
- Check `package.json` dependencies
- Run `npm install` locally
- Commit `package-lock.json`

**Error: "Environment variable not set"**
- Verify all env vars in Vercel dashboard
- Check spelling and format
- Redeploy after adding

### Authentication Not Working

**Google Sign-In fails:**
- Add Vercel domain to Firebase Authorized Domains
- Check Firebase Auth configuration
- Verify `NEXT_PUBLIC_FIREBASE_*` variables

**Email sign-in fails:**
- Check Firebase Auth is enabled
- Verify API keys are correct

### Images Not Loading

**CORS errors:**
- Add Vercel domain to Next.js image domains
- Update Firebase Storage CORS
- Check image URLs are HTTPS

### AI Assistant Not Responding

**OpenAI API errors:**
- Verify API key is correct
- Check API credits/billing
- Review rate limits
- Check error logs in Vercel

---

## Deployment Checklist

Before going live:

- [ ] All environment variables set
- [ ] Firebase authorized domains updated
- [ ] Production Firestore rules applied
- [ ] Storage CORS configured
- [ ] Test all authentication flows
- [ ] Test AI assistant thoroughly
- [ ] Add sample products to production
- [ ] Set up admin user
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Set up monitoring
- [ ] Configure analytics
- [ ] Set budget alerts (Firebase & OpenAI)
- [ ] Create backup strategy
- [ ] Document admin processes
- [ ] Test error scenarios

---

## Next Steps

1. **Marketing:**
   - Share on social media
   - Submit to product directories
   - Create demo video

2. **Features:**
   - Add payment integration (Stripe/Razorpay)
   - Implement order management
   - Add product reviews
   - Create wish lists

3. **Optimization:**
   - Image optimization
   - Code splitting
   - CDN configuration
   - Cache strategies

---

**🎉 Congratulations! Your AI Electronics Store is now live!**

Production URL: https://your-app.vercel.app
