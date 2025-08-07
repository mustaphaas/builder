# KanoProc - Kano State E-Procurement Platform

A modern, comprehensive e-procurement platform for Kano State Government, featuring real-time data management, multi-language support, and advanced AI-powered procurement intelligence.

![KanoProc Platform](https://img.shields.io/badge/Status-Active-green) ![Firebase](https://img.shields.io/badge/Firebase-Enabled-orange) ![React](https://img.shields.io/badge/React-18.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-teal)

## 🌟 Features

### 🏛️ **Government Procurement Management**

- **Tender Publishing & Management** - Create, publish, and manage procurement opportunities
- **Company Registration & Verification** - Streamlined vendor registration with document verification
- **Bid Management** - Digital bid submission and evaluation process
- **Contract Tracking** - Real-time project progress monitoring and milestone tracking
- **Audit Trails** - Comprehensive logging for transparency and accountability

### 🌍 **Multi-Language Support**

- **English & Hausa** - Complete localization for local accessibility
- **Dynamic Language Switching** - Instant language toggle throughout the platform
- **Cultural Localization** - Appropriate terminology and context for local users

### 🤖 **AI-Powered Intelligence**

- **Smart Tender Matching** - AI algorithms match vendors with relevant opportunities
- **Fraud Detection** - Machine learning models detect anomalies and prevent fraudulent activities
- **Predictive Analytics** - Forecast project timelines, budgets, and potential risks
- **Document Processing** - Automated extraction and validation of tender documents

### 📱 **Modern User Experience**

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates** - Live notifications and data synchronization
- **Interactive Dashboard** - Comprehensive analytics and insights
- **Progressive Web App** - Fast loading and offline capabilities

## 🚀 Tech Stack

### **Frontend**

- **React 18** with TypeScript for robust UI development
- **Vite** for fast development and optimized builds
- **TailwindCSS 3** for modern, responsive styling
- **React Router 6** for SPA navigation
- **Radix UI** for accessible component library
- **Framer Motion** for smooth animations

### **Backend & Database**

- **Firebase Firestore** for scalable NoSQL database
- **Firebase Authentication** for secure user management
- **Firebase Storage** for document and file management
- **Firebase Hosting** for reliable deployment
- **Real-time Subscriptions** for live data updates

### **Development Tools**

- **TypeScript** for type safety and better developer experience
- **Vitest** for comprehensive testing
- **ESLint & Prettier** for code quality and formatting
- **Firebase CLI** for deployment and management

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    KanoProc Platform                        │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React + TypeScript + TailwindCSS)               │
│  ├── Authentication (Firebase Auth)                        │
│  ├── Real-time Data (Firestore)                           │
│  ├── File Storage (Firebase Storage)                       │
│  └── Multi-language Support (i18n)                        │
├─────────────────────────────────────────────────────────────┤
│  Backend Services (Firebase)                               │
│  ├── Firestore Database                                    │
│  │   ├── Users & Roles                                     │
│  │   ├── Companies & Verification                          │
│  │   ├── Tenders & Bids                                   │
│  │   ├── Contracts & Milestones                           │
│  │   └── Audit Logs                                       │
│  ├── Authentication & Authorization                        │
│  ├── Cloud Storage                                         │
│  └── Security Rules                                        │
└─────────────────────────────────────────────────────────────┘
```

## 🛠️ Quick Setup

### Prerequisites

- Node.js 18+ and npm
- Firebase CLI
- Git

### 1. Clone and Install

```bash
git clone https://github.com/YOUR_USERNAME/kano-proc-platform.git
cd kano-proc-platform
npm install
```

### 2. Firebase Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your Firebase configuration
# VITE_FIREBASE_API_KEY=your_api_key
# VITE_FIREBASE_PROJECT_ID=your_project_id
# etc.
```

### 3. Firebase Setup

```bash
# Login to Firebase
firebase login

# Initialize Firebase services
firebase init

# Deploy security rules
firebase deploy --only firestore:rules
```

### 4. Seed Database

```bash
# Populate with sample data
npx tsx scripts/seedFirestore.ts
```

### 5. Start Development

```bash
npm run dev
```

Visit `http://localhost:8080` to see the platform.

## 📚 Detailed Setup Guide

For complete step-by-step setup instructions, see:

- 📖 [Firebase Step-by-Step Setup Guide](./FIREBASE_STEP_BY_STEP_SETUP.md)
- 🔧 [Firebase Backend Setup Guide](./FIREBASE_BACKEND_SETUP.md)

## 🔐 Demo Accounts

After seeding the database, you can use these demo accounts:

### Admin Accounts

- **Admin**: `admin@kanostate.gov.ng` / `Admin@123`
- **Super User**: `superuser@kanostate.gov.ng` / `SuperUser@123`

### Demo Companies

- **Northern Construction Ltd** (Approved)
- **Sahel Medical Supplies** (Suspended)
- **TechSolutions Nigeria** (Approved, Active Contract)

## 📖 Database Collections

### Core Collections

- **`users`** - User profiles and roles
- **`companies`** - Vendor registrations and verification
- **`tenders`** - Procurement opportunities
- **`contracts`** - Awarded projects and milestones
- **`notifications`** - User notifications and alerts
- **`auditLogs`** - System activity tracking

### Sample Data Included

- 🏢 **5 Realistic Tenders** across different categories (Infrastructure, Healthcare, Education, Technology)
- 🏗️ **3 Demo Companies** with different approval statuses
- 📋 **1 Active Contract** with milestone tracking
- 🔔 **Multiple Notifications** for user engagement

## 🌐 Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run preview         # Preview production build

# Testing & Quality
npm test               # Run tests
npm run typecheck      # TypeScript validation
npm run format.fix     # Format code with Prettier

# Firebase
npx tsx scripts/seedFirestore.ts  # Seed database
firebase deploy --only firestore:rules  # Deploy rules
firebase deploy --only hosting          # Deploy to hosting
```

## 🔒 Security Features

### Authentication & Authorization

- **Role-based Access Control** (Admin, Super User, Company)
- **JWT Token Management** with Firebase Auth
- **Session Management** with automatic renewal

### Data Protection

- **Firestore Security Rules** for document-level permissions
- **Input Validation** with Zod schemas
- **XSS Protection** with sanitized inputs
- **HTTPS Enforcement** for all communications

### Audit & Compliance

- **Complete Audit Trails** for all actions
- **Data Encryption** at rest and in transit
- **Privacy Controls** for sensitive information
- **Compliance Ready** for government standards

## 📈 Real-time Features

### Live Updates

- **Tender Publications** - Instant notifications when new tenders are published
- **Bid Submissions** - Real-time bid counting and updates
- **Contract Progress** - Live milestone updates and progress tracking
- **System Notifications** - Immediate alerts for important events

### Dashboard Analytics

- **Live Statistics** - Real-time procurement metrics
- **Activity Feeds** - Current platform activity
- **Performance Monitoring** - System health and usage analytics

## 🎯 AI Features (Mockup)

The platform includes an interactive AI dashboard mockup showcasing:

- **Smart Tender Matching** with confidence scores
- **Real-time Risk Assessment** with automated alerts
- **Fraud Detection Timeline** with visual analytics
- **Performance Metrics** with live updates
- **Market Intelligence** with price fluctuation monitoring

## 🌍 Internationalization

### Supported Languages

- **English** - Primary language for government operations
- **Hausa** - Local language for broader accessibility

### Translation Coverage

- Complete UI translation for all components
- Dynamic language switching without page reload
- Cultural adaptation for local context
- Number and date formatting for local conventions

## 📱 Deployment

### Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

### Custom Domain Setup

1. Configure domain in Firebase Console
2. Update DNS settings
3. Enable SSL certificate

### Environment Configuration

- **Development**: Local Firebase emulators
- **Staging**: Firebase test project
- **Production**: Firebase production project

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation

- [Firebase Step-by-Step Setup](./FIREBASE_STEP_BY_STEP_SETUP.md)
- [Firebase Backend Guide](./FIREBASE_BACKEND_SETUP.md)
- [Firebase Web Documentation](https://firebase.google.com/docs/web/setup)

### Getting Help

- 📧 **Email**: support@kanoproc.gov.ng
- 📚 **Documentation**: Check the setup guides in this repository
- 🐛 **Issues**: Report bugs via GitHub Issues

## 🎉 Acknowledgments

- **Kano State Government** for the vision and requirements
- **Firebase Team** for the excellent backend services
- **React Community** for the powerful frontend framework
- **Open Source Contributors** for the amazing libraries and tools

---

**Built with ❤️ for transparent and efficient government procurement in Kano State, Nigeria.**

[![Firebase](https://img.shields.io/badge/Powered%20by-Firebase-orange)](https://firebase.google.com/)
[![React](https://img.shields.io/badge/Built%20with-React-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/Written%20in-TypeScript-blue)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Styled%20with-TailwindCSS-teal)](https://tailwindcss.com/)
