# 🚀 Deploy to Netlify - Quick Guide

Deploy your Vehicle Inspection App to Netlify in under 2 minutes!

## Method 1: Drag & Drop (Fastest - 30 seconds) ⚡

1. **Build your app locally:**
   ```bash
   npm run build
   ```

2. **Open Netlify:**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Sign up/Login (free account with GitHub/GitLab/Email)

3. **Deploy:**
   - Drag the `dist` folder from your project root
   - Drop it on the Netlify dashboard
   - ✅ **Done! Your app is live!**

4. **Copy your live URL** (e.g., `https://random-name-123.netlify.app`)

---

## Method 2: Connect GitHub Repo (Recommended for Updates) 🔄

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Vehicle Inspection App"

# Create a new repo on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Netlify

1. **Go to Netlify Dashboard:**
   - Visit [app.netlify.com](https://app.netlify.com)
   - Click **"Add new site"** → **"Import an existing project"**

2. **Connect GitHub:**
   - Click **"GitHub"** button
   - Authorize Netlify (one-time)
   - Select your repository

3. **Build Settings (Auto-detected, but verify):**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `18` (auto-set from netlify.toml)

4. **Click "Deploy site"**
   - Wait 1-2 minutes for build
   - ✅ **Your app is live!**

### Step 3: Auto-Deploy on Every Push

- Every time you push to GitHub, Netlify automatically rebuilds and deploys!
- You'll get a notification email when deployment completes

---

## Method 3: Netlify CLI (For Developers) 💻

### Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Login & Deploy

```bash
# Login to Netlify
netlify login

# Deploy (from project root)
netlify deploy

# For production deployment:
netlify deploy --prod
```

---

## 📋 Build Settings Reference

If you need to manually configure in Netlify Dashboard:

| Setting | Value |
|---------|-------|
| **Build command** | `npm run build` |
| **Publish directory** | `dist` |
| **Node version** | `18` (or latest LTS) |

---

## 🔧 Important Files (Already Created)

✅ **netlify.toml** - Auto-configures build settings
✅ **public/_redirects** - Ensures React Router works correctly (SPA routing)

These files are already in your project! Netlify will use them automatically.

---

## 🌐 Custom Domain Setup (Optional)

### Add Custom Domain:

1. Go to your site in Netlify Dashboard
2. Click **"Domain settings"**
3. Click **"Add custom domain"**
4. Enter your domain (e.g., `inspectionapp.com`)
5. Follow DNS instructions:
   - Add a CNAME record pointing to your Netlify site
   - Or use Netlify's nameservers

### SSL Certificate:

- Netlify automatically provides **free SSL certificates**
- HTTPS is enabled by default for all domains

---

## ⚡ Quick Checklist

- [ ] Run `npm run build` locally to test build
- [ ] Push code to GitHub (if using Method 2)
- [ ] Deploy via Netlify (drag-drop or connect repo)
- [ ] Verify your live URL works
- [ ] Share link with client! 🎉

---

## 🐛 Troubleshooting

### Build Fails?

```bash
# Test build locally first
npm run build

# If it works locally but fails on Netlify:
# - Check Node version (should be 18+)
# - Check netlify.toml is in root directory
# - Check build logs in Netlify dashboard
```

### Routing Doesn't Work?

- ✅ Already fixed with `public/_redirects` file
- This ensures all routes redirect to `index.html` (SPA requirement)

### Need Environment Variables?

1. Go to Netlify Dashboard → Site settings → Environment variables
2. Add variables as needed (e.g., `VITE_API_KEY=your_key`)
3. Redeploy site

---

## 📱 Your Live URL Format

After deployment, your app will be live at:
- **Random:** `https://random-words-123.netlify.app`
- **Custom:** `https://yourdomain.com` (after domain setup)

**Share this link immediately!** 🚀

---

## 💡 Pro Tips

1. **Preview Deploys:** Every pull request gets a preview URL automatically
2. **Branch Deploys:** Deploy from different branches (staging, production)
3. **Rollback:** One-click rollback to previous deployments
4. **Analytics:** Free analytics available in Netlify dashboard
5. **Forms:** Netlify Forms work out of the box (if you add forms later)

---

## 🎉 You're Done!

Your app is now live on Netlify. Bookmark your site dashboard for easy access to:
- Deployment history
- Domain settings
- Analytics
- Build logs

**Need help?** Check Netlify docs: https://docs.netlify.com

