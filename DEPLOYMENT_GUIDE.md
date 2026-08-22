# Deployment Guide - Free Portfolio Hosting

## 🚀 Best Option: Netlify (Recommended)

### Why Netlify?
- ✅ 100% Free
- ✅ Instant deployment (drag & drop)
- ✅ Free HTTPS certificate
- ✅ Free subdomain (your-site.netlify.app)
- ✅ Global CDN (super fast)
- ✅ No credit card required

### Steps to Deploy:

#### 1. Build Your Project
```bash
npm run build
```
This creates a `dist/amer-elrouby-portfolio` folder with your production files.

#### 2. Deploy to Netlify
**Option A: Drag & Drop (Easiest)**
1. Go to https://app.netlify.com/drop
2. Drag the `dist/amer-elrouby-portfolio` folder to the page
3. Done! You'll get a public link instantly

**Option B: Using Netlify CLI (For future updates)**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist/amer-elrouby-portfolio
```

#### 3. Custom Domain (Optional)
- You can connect your own domain for free
- Or use the free Netlify subdomain

---

## 🔥 Alternative: Firebase Hosting

### Steps:

#### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### 2. Initialize Firebase
```bash
firebase login
firebase init hosting
```

#### 3. Configure firebase.json
Create `firebase.json` in your project root:
```json
{
  "hosting": {
    "public": "dist/amer-elrouby-portfolio",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

#### 4. Deploy
```bash
firebase deploy
```

---

## ⚡ Quick Start (Fastest Method)

1. Run: `npm run build`
2. Go to: https://app.netlify.com/drop
3. Drag folder: `dist/amer-elrouby-portfolio`
4. Share your link!

---

## 📝 Important Notes

### For Angular Apps:
- Make sure routing works by adding this to `src/index.html` in the `<head>`:
```html
<base href="/">
```

### For GitHub Pages (Alternative):
If you want to use GitHub Pages instead:
```bash
ng add angular-cli-ghpages
ng deploy --base-href="https://yourusername.github.io/your-repo-name/"
```

---

## 🎯 Recommendation

**Use Netlify** - It's the fastest and easiest:
1. Build: `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag `dist/amer-elrouby-portfolio`
4. Get your public link in 10 seconds!

No configuration needed, completely free, and your portfolio will be live instantly.