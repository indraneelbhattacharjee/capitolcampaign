# Capitol Campaigns - Deployment Guide

A comprehensive guide for deploying the Capitol Campaigns React website to production.

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git
- A hosting platform (Netlify, Vercel, AWS, etc.)

### Local Development
```bash
# Clone the repository
git clone <repository-url>
cd capitol-campaigns

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 📦 Build Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
REACT_APP_SITE_URL=https://your-domain.com
REACT_APP_GA_TRACKING_ID=your-google-analytics-id
REACT_APP_CONTACT_EMAIL=info@capitolcampaigns.com
```

### Build Scripts
```bash
# Development build
npm run build

# Production build with optimization
npm run build --production

# Analyze bundle size
npm run build --analyze
```

## 🌐 Deployment Options

### 1. Netlify (Recommended)

#### Automatic Deployment
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy automatically on push to main branch

#### Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=build
```

#### Netlify Configuration
Create `netlify.toml` in the root:
```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### 2. Vercel

#### Automatic Deployment
1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect React settings
3. Deploy automatically on push

#### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### 3. AWS S3 + CloudFront

#### Setup Steps
1. Create S3 bucket for static hosting
2. Upload build files to S3
3. Configure CloudFront distribution
4. Set up custom domain

#### Deployment Script
```bash
#!/bin/bash
# deploy.sh

# Build the project
npm run build

# Sync with S3
aws s3 sync build/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

### 4. GitHub Pages

#### Setup
1. Add `homepage` to package.json:
```json
{
  "homepage": "https://yourusername.github.io/capitol-campaigns"
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add deploy scripts to package.json:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

4. Deploy:
```bash
npm run deploy
```

## 🔧 Production Optimizations

### Performance
- ✅ Code splitting with React.lazy()
- ✅ Image optimization
- ✅ Service worker for caching
- ✅ Gzip compression
- ✅ CDN for static assets

### SEO
- ✅ Meta tags optimization
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Sitemap generation
- ✅ robots.txt configuration

### Security
- ✅ HTTPS enforcement
- ✅ Security headers
- ✅ CSP (Content Security Policy)
- ✅ XSS protection

## 📱 PWA Configuration

### Service Worker
The app includes a service worker for:
- Offline functionality
- Caching strategies
- Background sync
- Push notifications

### Manifest
Web app manifest is configured for:
- App installation
- Splash screen
- Theme colors
- Icons for all devices

## 🎨 Customization

### Branding
- Update logo: Replace `public/CC-logo.png`
- Change colors: Modify CSS variables in `src/App.css`
- Update content: Edit component files in `src/components/`

### Favicons
All favicon files are in `public/`:
- `favicon.ico` - Standard favicon
- `apple-touch-icon.png` - iOS devices
- `android-chrome-*.png` - Android devices
- `mstile-*.png` - Windows tiles

## Analytics & Monitoring

### Google Analytics
Add your GA tracking ID to `.env`:
```env
REACT_APP_GA_TRACKING_ID=G-XXXXXXXXXX
```

### Performance Monitoring
- Lighthouse CI for performance audits
- Web Vitals monitoring
- Error tracking with Sentry

## CI/CD Pipeline

### GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: './build'
        production-branch: main
        github-token: ${{ secrets.GITHUB_TOKEN }}
        deploy-message: "Deploy from GitHub Actions"
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### Deployment Issues
- Check build logs for errors
- Verify environment variables
- Ensure all dependencies are installed
- Check file permissions

#### Performance Issues
- Run Lighthouse audit
- Optimize images
- Enable compression
- Use CDN for assets

## 📞 Support

### Contact Information
- **Email**: info@capitolcampaigns.com
- **Phone**: (555) 123-4567
- **Address**: 1004 P Street, Suite 3, Sacramento, CA 95814

### Documentation
- [React Documentation](https://reactjs.org/docs/)
- [Create React App](https://create-react-app.dev/)
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)

## 📄 License

This project is proprietary to Capitol Campaigns. All rights reserved.

---