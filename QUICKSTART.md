# Quick Start Guide 🚀

## Installation (3 Easy Steps)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 3: Start Building!

Go to **"Build Resume"** button and start creating your professional resume.

---

## Features to Explore

### 1. **Multiple Resume Templates**
- Modern Minimal
- Corporate Professional  
- Futuristic Neon
- Creative Designer

Switch templates in real-time while building your resume.

### 2. **AI Assistant**
- Generate professional summaries
- Improve your career objective
- Get skill suggestions

### 3. **Live Preview**
See your resume update instantly as you type.

### 4. **Local Storage**
Your resume is automatically saved to your browser.

### 5. **Export**
Download your resume as PDF (requires html2pdf library).

---

## Building for Production

```bash
npm run build
```

Creates an optimized build in the `build/` folder, ready to deploy.

---

## Deploy in Seconds

### GitHub Pages
```bash
npm run deploy
```

### Netlify
Connect your GitHub repo to Netlify - it deploys automatically!

### Vercel
Same as Netlify - connect GitHub and it's done!

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

---

## File Structure

```
src/
├── components/       # React components
├── pages/           # Page components
├── styles/          # Global styles
├── App.js           # Main app component
└── index.js         # Entry point
```

---

## Customization

### Change Colors
Edit `/src/styles/global.css` CSS variables:
```css
--neon-blue: #00d4ff;
--neon-purple: #8b00ff;
```

### Add New Resume Fields
1. Update `resumeData` state in `App.js`
2. Add form input in `ResumeForm.js`
3. Add display in template files

### Create New Template
1. Create file: `/src/components/templates/YourTemplate.js`
2. Add to templates in `ResumePreview.js`
3. Add to selector in `ResumeBuilder.js`

---

## Troubleshooting

### Port 3000 already in use?
```bash
npm start -- --port 3001
```

### Need to clean install?
```bash
rm -rf node_modules
npm install
npm start
```

### Styles not updating?
Clear browser cache: `Ctrl+Shift+Delete`

---

## Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm start`  
3. ✅ Test all features
4. ✅ Customize colors/fonts
5. ✅ Deploy to GitHub/Netlify/Vercel
6. ✅ Share with others!

---

**For more details, see [README.md](./README.md) and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**

Happy building! 🎉
