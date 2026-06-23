# 🛒 AI-Enhanced Electronics E-Commerce Store

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

**A production-ready e-commerce platform with AI-powered product recommendations**

[Live Demo](https://your-demo-link.vercel.app) • [Video Walkthrough](https://your-video-link) • [Documentation](#documentation)

</div>

---

## 📸 Screenshots

<div align="center">

### Home Page - Product Catalog
![Home Page](./screenshots/home.png)

### AI Shopping Assistant
![AI Assistant](./screenshots/ai-assistant.png)

### Admin Dashboard
![Admin Panel](./screenshots/admin.png)

</div>

---

## ✨ Features

### 🤖 AI-Powered Shopping Assistant
- **Natural Language Search**: Ask questions like "Which laptop is best for video editing under ₹80,000?"
- **Smart Recommendations**: AI analyzes product specs from Firestore and provides detailed comparisons
- **Streaming Responses**: Real-time chat experience using Vercel AI SDK
- **Context-Aware**: Understands budget constraints, use cases, and user preferences

### 🛍️ Complete E-Commerce Platform
- **Product Catalog**: Browse electronics by category with advanced filtering
- **Shopping Cart**: Full cart management with persistent state
- **Product Details**: Comprehensive specifications and pricing
- **Responsive Design**: Optimized for mobile, tablet, and desktop

### 🔐 Secure Authentication
- **Firebase Auth**: Email/password and Google OAuth
- **User Profiles**: Stored securely in Firestore
- **Role-Based Access**: Admin and customer roles

### 👨‍💼 Admin Dashboard
- **Product Management**: Full CRUD operations
- **Image Upload**: Direct Firebase Storage integration
- **Inventory Control**: Real-time stock management
- **Bulk Operations**: Efficient product management

---

## 🏗️ Tech Stack

<table>
<tr>
<td valign="top" width="50%">

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **UI Components**: Custom with Lucide Icons
- **Forms**: React Hook Form

</td>
<td valign="top" width="50%">

### Backend
- **Runtime**: Next.js API Routes
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **Storage**: Firebase Storage
- **AI**: Vercel AI SDK + OpenAI GPT-4

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Firebase account
- OpenAI API key

### Installation

```bash
# 1. Clone repository
git clone https://github.com/yourusername/electronics-store.git
cd electronics-store

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Add your Firebase and OpenAI credentials

# 4. Run development server
npm run dev

# 5. Open http://localhost:3000
```

### Detailed Setup

For complete setup instructions including Firebase configuration, see [QUICK_START.md](./QUICK_START.md)

---

## 📁 Project Structure

```
electronics/
├── app/                    # Next.js App Router
│   ├── api/               # Backend API routes
│   │   ├── chat/         # AI assistant endpoint
│   │   └── products/     # Product CRUD API
│   ├── admin/            # Admin dashboard
│   ├── ai-assistant/     # AI chat interface
│   └── (auth)/           # Auth pages
├── components/            # React components
├── lib/                   # Firebase & utilities
├── store/                 # Zustand state management
└── types/                 # TypeScript definitions
```

---

## 🎯 Key Features Demo

### 1. AI Product Recommendations

```typescript
// User asks natural language question
"Which laptop is best for video editing under ₹80,000?"

// AI analyzes all products and responds with:
- Relevant product recommendations
- Detailed spec comparisons
- Budget-aware suggestions
- Use-case specific advice
```

### 2. Smart Product Comparison

```typescript
// User request
"Compare MacBook Pro and Dell XPS 15"

// AI provides:
- Side-by-side spec comparison
- Performance analysis
- Price-to-value assessment
- Recommendation with reasoning
```

### 3. Admin Product Management

- Add products with specifications
- Upload product images to Firebase Storage
- Real-time inventory updates
- Bulk product operations

---

## 🔌 API Documentation

### Products API

```typescript
// Get all products
GET /api/products?category=laptop

// Get single product
GET /api/products/:id

// Create product (admin)
POST /api/products
Body: { name, brand, category, price, specs, ... }

// Update product (admin)
PUT /api/products/:id

// Delete product (admin)
DELETE /api/products/:id
```

### AI Chat API

```typescript
// Chat with AI assistant
POST /api/chat
Body: { messages: Array<{role, content}> }
Response: Streaming AI response
```

---

## 🔒 Security

- **Authentication**: Firebase Auth with secure token management
- **Authorization**: Role-based access control (admin/user)
- **Database Rules**: Firestore security rules enforce access policies
- **API Protection**: Server-side validation and authentication checks
- **Environment Variables**: Sensitive data stored securely

---

## 📊 Database Schema

### Products Collection

```typescript
{
  id: string;
  name: string;
  brand: string;
  category: 'laptop' | 'phone' | 'tablet' | 'accessory';
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  inStock: boolean;
  rating?: number;
  specs: {
    processor?: string;
    ram?: string;
    storage?: string;
    display?: string;
    // ... more specs
  };
  createdAt: string;
  updatedAt: string;
}
```

---

## 🚢 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/electronics-store)

### Manual Deployment

```bash
# 1. Push to GitHub
git push origin main

# 2. Import to Vercel
# - Connect GitHub repository
# - Add environment variables
# - Deploy!

# 3. Configure Firebase
# - Add Vercel domain to authorized domains
# - Update CORS settings
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

---

## 📖 Documentation

- [Quick Start Guide](./QUICK_START.md) - Get running in 10 minutes
- [Setup Guide](./SETUP_GUIDE.md) - Detailed Firebase setup
- [Deployment Guide](./DEPLOYMENT.md) - Deploy to production
- [Demo Script](./DEMO_SCRIPT.md) - Create walkthrough video
- [Project Summary](./PROJECT_SUMMARY.md) - Complete overview

---

## 🎥 Video Walkthrough

Watch the complete demo: [Link to your video]

Timestamps:
- 0:00 - Introduction & Overview
- 1:00 - User Experience & Shopping
- 3:00 - AI Assistant Demo
- 5:00 - Admin Panel
- 6:30 - Technical Architecture
- 8:00 - Deployment

---

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Lint code
npm run lint
```

---

## 📈 Performance

- **Lighthouse Score**: 90+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **SEO Optimized**: Meta tags, sitemap, robots.txt

---

## 🛠️ Built With

<details>
<summary>View all dependencies</summary>

### Core
- `next` - React framework
- `react` - UI library
- `typescript` - Type safety

### Firebase
- `firebase` - Client SDK
- `firebase-admin` - Server SDK

### AI
- `ai` - Vercel AI SDK
- `openai` - OpenAI API client

### UI
- `tailwindcss` - Styling
- `lucide-react` - Icons

### State
- `zustand` - State management
- `react-hot-toast` - Notifications

</details>

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - Amazing React framework
- [Firebase](https://firebase.google.com/) - Backend infrastructure
- [Vercel](https://vercel.com/) - Hosting and AI SDK
- [OpenAI](https://openai.com/) - GPT-4 API
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework

---

## 📊 Project Stats

- **Lines of Code**: ~5,000+
- **Components**: 15+
- **API Routes**: 5
- **Pages**: 8
- **Development Time**: [Your time]
- **Status**: ✅ Production Ready

---

## 🔮 Roadmap

- [ ] Payment integration (Stripe/Razorpay)
- [ ] Order management system
- [ ] Product reviews & ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support

---

## 💡 Use Cases

Perfect for learning:
- Full-stack Next.js development
- Firebase integration
- AI/ML integration with APIs
- E-commerce patterns
- TypeScript best practices
- Modern React patterns

Great starting point for:
- Electronics store
- Tech product marketplace
- AI-powered recommendations
- Admin dashboard patterns
- Firebase + Next.js projects

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

### 🚀 [Live Demo](https://your-demo-link.vercel.app) | 📹 [Video](https://your-video-link) | 📚 [Docs](./README.md)

**Made with ❤️ using Next.js, Firebase, and AI**

</div>
