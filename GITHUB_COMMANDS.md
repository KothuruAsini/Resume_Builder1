# GitHub Setup - Copy & Paste Commands 📋

## Complete Step-by-Step Commands

Simply copy and paste these commands in order. Replace placeholders marked with `[YOUR_...]`

---

## Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Fill in:
   - **Repository name**: `resume-builder`
   - **Description**: `AI-Powered Resume Builder - Create professional resumes with AI assistance`
   - **Visibility**: **Public**
   - Leave everything else unchecked
3. Click **Create repository**

---

## Step 2: Setup Git Locally

Open Command Prompt/Terminal in your project folder and run:

```bash
# Initialize git
git init

# Configure git (first time only)
git config --global user.name "[YOUR_NAME]"
git config --global user.email "[YOUR_EMAIL]"

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: AI-Powered Resume Builder"

# Rename to main branch
git branch -M main

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/[YOUR_USERNAME]/resume-builder.git

# Push to GitHub
git push -u origin main
```

**Replace**:
- `[YOUR_NAME]` → Your name (e.g., "John Doe")
- `[YOUR_EMAIL]` → Your email (e.g., "john@example.com")
- `[YOUR_USERNAME]` → Your GitHub username

---

## Step 3: Verify on GitHub

Visit: `https://github.com/[YOUR_USERNAME]/resume-builder`

You should see all your files uploaded! ✅

---

## Step 4: Deploy to GitHub Pages

### Option 1: Using gh-pages (Recommended)

```bash
# Install github pages package
npm install --save-dev gh-pages

# Add to package.json (edit manually or use commands below)
# Windows:
powershell -Command "(Get-Content package.json) -replace '\"scripts\":', '\"homepage\": \"https://[YOUR_USERNAME].github.io/resume-builder/\",\"scripts\":' | Set-Content package.json"

# macOS/Linux:
# Edit package.json manually and add after "version" line:
# "homepage": "https://[YOUR_USERNAME].github.io/resume-builder/",

# Also update scripts section to include:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build",
```

**Manual Edit Alternative** (easier):
1. Open `package.json`
2. After the `"version"` line, add:
```json
  "homepage": "https://[YOUR_USERNAME].github.io/resume-builder/",
```
3. In the `"scripts"` section, add:
```json
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build",
```

Then run:
```bash
# Deploy to GitHub Pages
npm run deploy

# Wait 1-2 minutes, then visit:
# https://[YOUR_USERNAME].github.io/resume-builder/
```

---

## Step 5: Deploy to Netlify

```bash
# No installation needed!
# Just visit: https://app.netlify.com
# 
# Steps:
# 1. Click "New site from Git"
# 2. Select "GitHub"
# 3. Authorize & select your repository
# 4. Build command: npm run build
# 5. Publish directory: build
# 6. Click "Deploy site"
#
# Your site will be live in ~2 minutes!
```

---

## Step 6: Deploy to Vercel

```bash
# No installation needed!
# Just visit: https://vercel.com/new
#
# Steps:
# 1. Click "New Project"
# 2. Select "Import Git Repository"
# 3. Paste: https://github.com/[YOUR_USERNAME]/resume-builder
# 4. Click "Import"
# 5. Click "Deploy"
#
# Your site will be live in ~1 minute!
```

---

## Make Updates Later

After making changes locally:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with message
git commit -m "Your description of changes"

# Push to GitHub
git push

# If using GitHub Pages, also run:
npm run deploy

# If using Netlify/Vercel: Changes deploy automatically!
```

---

## Quick Command Reference

```bash
# Check git status
git status

# View recent commits
git log --oneline

# Undo last commit (before push)
git reset --soft HEAD~1

# Create new branch
git checkout -b feature-name

# Push new branch
git push -u origin feature-name

# Delete branch
git branch -d feature-name

# See all branches
git branch -a
```

---

## Troubleshooting

### "fatal: not a git repository"
```bash
# You're in wrong folder. Navigate to Resume_Builder folder first:
cd Resume_Builder
git status
```

### "fatal: remote already exists"
```bash
# Remove old remote
git remote remove origin

# Add new one
git remote add origin https://github.com/[YOUR_USERNAME]/resume-builder.git
```

### "error: src refspec main does not match any"
```bash
# You have no commits. Create one first:
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

### "npm ERR! code E404 - Package not found"
```bash
# Clear npm cache
npm cache clean --force
npm install
```

---

## Complete Single-Command Setup

For advanced users, here's everything in one script:

**Windows (PowerShell):**
```powershell
git init; git config --global user.name "Your Name"; git config --global user.email "your@email.com"; git add .; git commit -m "Initial commit"; git branch -M main; git remote add origin https://github.com/YOUR_USERNAME/resume-builder.git; git push -u origin main
```

**macOS/Linux (Bash):**
```bash
git init && git config --global user.name "Your Name" && git config --global user.email "your@email.com" && git add . && git commit -m "Initial commit" && git branch -M main && git remote add origin https://github.com/YOUR_USERNAME/resume-builder.git && git push -u origin main
```

---

## Verify Everything Works

1. ✅ **Repository created**: Visit https://github.com/[YOUR_USERNAME]/resume-builder
2. ✅ **Files uploaded**: See your project files on GitHub
3. ✅ **Deployment working**: Visit your live URL (GitHub Pages/Netlify/Vercel)
4. ✅ **Updates working**: Make a change, push, and see it update

---

## Sharing Your Project

### For GitHub:
```
https://github.com/[YOUR_USERNAME]/resume-builder
```

### For Live Demo:

**GitHub Pages:**
```
https://[YOUR_USERNAME].github.io/resume-builder/
```

**Netlify:**
```
https://your-site.netlify.app
```

**Vercel:**
```
https://your-site.vercel.app
```

---

## Share on Social Media / Resume

```
🚀 I built an AI-Powered Resume Builder!

✨ Features:
- Multiple professional templates
- AI-powered suggestions
- Real-time preview
- PDF download
- Dark mode with animations

🔗 Try it: https://[YOUR_USERNAME].github.io/resume-builder/
📝 GitHub: https://github.com/[YOUR_USERNAME]/resume-builder

#React #WebDevelopment #AI #ResumeBuilder
```

---

## Next: Local Development

After pushing to GitHub, continue development:

```bash
# Start development server
npm start

# Make changes to code
# Changes auto-refresh in browser

# When ready to deploy changes:
git add .
git commit -m "Description of what changed"
git push

# And redeploy if needed:
npm run deploy  # for GitHub Pages
# Netlify/Vercel auto-deploy
```

---

## All Set! 🎉

Your AI-Powered Resume Builder is now:
✅ On GitHub
✅ Live on the internet
✅ Ready to share
✅ Easy to update

**Congratulations!** 🚀

---

**Need more help?**
- 📖 See README.md for full documentation
- 🚀 See DEPLOYMENT_GUIDE.md for detailed deployment
- ⚡ See QUICKSTART.md for quick setup

**Happy coding!** 💻
