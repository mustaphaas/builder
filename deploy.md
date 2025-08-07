# Deployment Guide for KanoProc Platform

This guide covers different deployment options for the KanoProc e-procurement platform.

## 🚀 Firebase Hosting (Recommended)

Firebase Hosting is the recommended deployment method as it's already configured.

### Quick Deploy

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy --only hosting
```

### Custom Domain Setup

```bash
# Add custom domain in Firebase Console
firebase hosting:sites:create kanoproc-platform

# Connect custom domain
# Follow instructions in Firebase Console
```

## 🌐 Netlify Deployment

### Option 1: GitHub Integration

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist/spa`
4. Add environment variables in Netlify dashboard

### Option 2: Manual Deploy

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist/spa
```

### Environment Variables for Netlify

Add these in Netlify dashboard:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your_app_id
```

## ⚡ Vercel Deployment

### GitHub Integration

1. Connect repository to Vercel
2. Set framework preset: `Vite`
3. Set build command: `npm run build`
4. Set output directory: `dist/spa`

### Manual Deploy

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 🐳 Docker Deployment

### Dockerfile

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist/spa /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and Run

```bash
# Build Docker image
docker build -t kanoproc-platform .

# Run container
docker run -p 80:80 kanoproc-platform
```

## 📊 GitHub Pages (Static Only)

Note: GitHub Pages doesn't support server-side features, only static hosting.

### Setup

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist/spa"

# Deploy
npm run build
npm run deploy
```

## 🔧 Environment Configuration

### Production Environment Variables

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_production_api_key
VITE_FIREBASE_AUTH_DOMAIN=kanoproc-prod.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=kanoproc-prod
VITE_FIREBASE_STORAGE_BUCKET=kanoproc-prod.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your_production_app_id

# Production Settings
VITE_FIREBASE_USE_EMULATORS=false
NODE_ENV=production
```

### Development Environment

```env
# Firebase Configuration (Development)
VITE_FIREBASE_API_KEY=your_dev_api_key
VITE_FIREBASE_AUTH_DOMAIN=kanoproc-dev.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=kanoproc-dev
VITE_FIREBASE_STORAGE_BUCKET=kanoproc-dev.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your_dev_app_id

# Development Settings
VITE_FIREBASE_USE_EMULATORS=true
NODE_ENV=development
```

## 🔒 Security Considerations

### Production Checklist

- [ ] Update Firebase security rules for production
- [ ] Enable Firebase App Check for security
- [ ] Set up proper CORS policies
- [ ] Configure CSP headers
- [ ] Enable HTTPS/SSL certificates
- [ ] Set up monitoring and alerts
- [ ] Configure backup and disaster recovery

### Firebase Security Rules (Production)

```javascript
// Stricter rules for production
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Require authentication for all operations
    match /{document=**} {
      allow read, write: if request.auth != null;
    }

    // Specific rules for each collection...
  }
}
```

## 📈 Monitoring & Analytics

### Firebase Analytics

```javascript
// Enable in production
import { getAnalytics } from "firebase/analytics";
const analytics = getAnalytics(app);
```

### Performance Monitoring

```javascript
// Enable performance monitoring
import { getPerformance } from "firebase/performance";
const perf = getPerformance(app);
```

## 🔄 CI/CD Pipeline

### GitHub Actions (Firebase)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Firebase
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "18"
      - run: npm ci
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: "${{ secrets.GITHUB_TOKEN }}"
          firebaseServiceAccount: "${{ secrets.FIREBASE_SERVICE_ACCOUNT }}"
          projectId: kanoproc-platform
```

## 🆘 Troubleshooting

### Common Issues

1. **Build Failures**: Check environment variables
2. **Firebase Connection**: Verify project configuration
3. **Asset Loading**: Check public path configuration
4. **Authentication Issues**: Verify Firebase Auth domain

### Debug Commands

```bash
# Check build output
npm run build -- --debug

# Analyze bundle size
npm run build -- --analyze

# Test production build locally
npm run preview
```

## 📚 Additional Resources

- [Firebase Hosting Documentation](https://firebase.google.com/docs/hosting)
- [Netlify Deployment Guide](https://docs.netlify.com/)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
