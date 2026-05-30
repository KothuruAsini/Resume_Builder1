# 🚀 Getting Started - Copy & Paste Commands

## The Fastest Way to Get Running

### Command 1: Navigate to Project
```bash
cd Resume_Builder
```

### Command 2: Install Dependencies (One-Time)
```bash
npm install
```
*This takes 1-2 minutes. Grab a coffee! ☕*

### Command 3: Start Development Server
```bash
npm start
```
*Your browser will automatically open*

### Command 4: Open Your Resume Builder
Visit: **http://localhost:3000**

---

## That's It! 🎉

You now have a fully functional AI Resume Builder running locally!

### What to do next:
1. Click **"Build Resume"**
2. Fill in your information
3. Try different templates
4. Test AI features
5. Refresh page (data persists!)

---

## Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

---

## Deploy to Web (Pick One)

### Option 1: GitHub Pages
```bash
npm install --save-dev gh-pages
npm run deploy
```

### Option 2: Netlify
Visit: https://app.netlify.com
- Connect GitHub repo
- Auto-deploys on push

### Option 3: Vercel
Visit: https://vercel.com/new
- Connect GitHub repo
- Auto-deploys on push

See **DEPLOYMENT_GUIDE.md** for detailed instructions.

---

## Stop Development Server

```bash
Ctrl+C
```

(or Cmd+C on Mac)

---

## Resume Files

All your resume data is saved in **browser local storage**. To clear it:
```
Open DevTools (F12) → Application → Local Storage → Clear All
```

---

## File Locations

- **Source Code**: `src/` folder
- **Components**: `src/components/`
- **Templates**: `src/components/templates/`
- **Styles**: `src/styles/`
- **App Config**: `App.js`

---

## Quick Customization

### Change Colors
Edit: `src/styles/global.css`
Look for: `--neon-blue: #00d4ff;`

### Change Fonts
Edit: `src/styles/global.css`
Look for: `font-family: 'Poppins'`

### Add New Resume Section
Edit: `src/App.js`
Look for: `resumeData` state

---

## Useful npm Commands

```bash
npm start          # Start dev server
npm run build      # Create production build
npm install        # Install dependencies
npm update         # Update packages
npm list           # List installed packages
npm run deploy     # Deploy to GitHub Pages
```

---

## Troubleshooting

### Port 3000 Already in Use
```bash
npm start -- --port 3001
```

### Dependencies Not Found
```bash
rm -rf node_modules
npm install
npm start
```

### Clear Cache
```bash
npm cache clean --force
```

---

## Documentation

| File | Purpose |
|------|---------|
| **START_HERE.md** | This file |
| **README.md** | Full documentation |
| **QUICKSTART.md** | Quick setup guide |
| **DEPLOYMENT_GUIDE.md** | Deploy to web |
| **GITHUB_COMMANDS.md** | GitHub setup |

---

## Project Structure

```
Resume_Builder/
├── src/
│   ├── components/      ← React components
│   ├── pages/          ← Page components
│   ├── styles/         ← CSS styles
│   ├── App.js          ← Main app
│   └── index.js        ← Entry point
├── public/             ← Static files
├── package.json        ← Dependencies
└── README.md           ← Full docs
```

---

## Browser Developer Tools

Press: **F12** or **Cmd+Option+I** (Mac)

### Useful Tabs:
- **Elements**: View HTML/CSS
- **Console**: See errors/logs
- **Application**: View local storage
- **Network**: Check API calls

---

## VS Code Tips

### Open Terminal in VS Code
Click: **Terminal** → **New Terminal**
Or press: `Ctrl+Shift+` (backtick)

### Format Code
Press: `Shift+Alt+F` (Windows) or `Shift+Option+F` (Mac)

### Install Extensions
- **ES7+ React/Redux/React-Native snippets**
- **Prettier - Code formatter**
- **Thunder Client** (for API testing)

---

## Git Commands (If Needed)

```bash
git init                          # Initialize repo
git add .                         # Stage changes
git commit -m "message"           # Commit changes
git push                          # Push to GitHub
git pull                          # Pull from GitHub
git status                        # Check status
git log --oneline                 # View history
```

---

## Environment Setup (One-Time)

### Install Node.js
Download from: https://nodejs.org
- Choose **LTS version**
- Run installer and follow steps
- Restart your computer

### Verify Installation
```bash
node --version
npm --version
```

---

## Next Steps After Setup

### Phase 1: Exploration (5 mins)
- ✅ Run the app
- ✅ Click around
- ✅ Try all features

### Phase 2: Testing (10 mins)
- ✅ Enter sample data
- ✅ Switch templates
- ✅ Test AI buttons
- ✅ Refresh page (check persistence)

### Phase 3: Customization (Optional)
- ✅ Change colors
- ✅ Modify fonts
- ✅ Add custom sections
- ✅ Create new templates

### Phase 4: Deployment (Optional)
- ✅ Build for production
- ✅ Deploy to GitHub/Netlify/Vercel
- ✅ Share with others

---

## Keyboard Shortcuts

```bash
Ctrl+C         - Stop server
Ctrl+Shift+C   - Open DevTools
F12            - Toggle DevTools
Ctrl+S         - Save file
Ctrl+A         - Select all
Ctrl+Z         - Undo
Ctrl+Y         - Redo
```

---

## Common Questions

**Q: Where is my data saved?**
A: Browser's local storage (until you clear cache)

**Q: Can I export as PDF?**
A: Yes, click "Download PDF" button

**Q: Can I use my own domain?**
A: Yes, see DEPLOYMENT_GUIDE.md

**Q: How do I add more templates?**
A: See README.md for instructions

**Q: Can I run multiple projects?**
A: Yes, use different ports: `npm start -- --port 3002`

---

## Performance Tips

### Faster npm install
```bash
npm install --legacy-peer-deps
```

### Clear npm cache
```bash
npm cache clean --force
```

### Update npm
```bash
npm install -g npm@latest
```

---

## Need Help?

1. ✅ Check **README.md** - Full docs
2. ✅ Check **DEPLOYMENT_GUIDE.md** - Deploy help
3. ✅ Check browser console (F12) - Error messages
4. ✅ Google the error message
5. ✅ Check StackOverflow

---

## Success! 🎊

You're now ready to:
- ✅ Run the resume builder
- ✅ Create beautiful resumes
- ✅ Deploy to the internet
- ✅ Share with others

**Let's do this! 🚀**

---

**Remember**: The three commands to get started:
```bash
cd Resume_Builder
npm install
npm start
```

That's all you need! Enjoy! 🎉
