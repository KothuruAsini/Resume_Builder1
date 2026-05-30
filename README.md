# AI-Powered Resume Builder 🚀

A premium, futuristic AI-powered resume builder web application for students, developers, and job seekers. Create professional resumes with real-time preview, multiple modern templates, AI-powered suggestions, and PDF download.

## ✨ Features

- **AI-Powered Assistance**: Generate professional summaries, improve objectives, and suggest skills
- **Multiple Templates**: Choose from 4 professionally designed resume templates
- **Live Preview**: Real-time resume preview as you type
- **PDF Download**: Export your resume as a high-quality PDF file
- **Local Storage**: Auto-save your resume data to browser storage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Dark mode with glassmorphism effects, animations, and neon aesthetics
- **Dynamic Sections**: Add/remove education, experience, projects, and certifications

## 🎨 Design Features

- **Dark Mode**: Premium dark theme with glassmorphism
- **Neon Glow Effects**: Cyan and purple neon aesthetic
- **Smooth Animations**: Fade-in, slide-in, and scale animations
- **Interactive Buttons**: Gradient buttons with hover effects
- **Futuristic UI**: AI-inspired dashboard style
- **Responsive Layout**: Mobile-first responsive design

## 📋 Available Resume Sections

1. **Personal Information**: Name, email, phone, LinkedIn, GitHub, address
2. **Career Objective**: Professional summary and career goals
3. **Education**: College, degree, CGPA, year
4. **Skills**: Technical and soft skills
5. **Experience**: Company, position, duration, description
6. **Projects**: Project name, description, technologies used

## 🎯 Resume Templates

1. **Modern Minimal** - Clean and minimalist design
2. **Corporate Professional** - Traditional business layout
3. **Futuristic Neon** - AI-inspired modern style
4. **Creative Designer** - Bold and artistic layout

## 🚀 Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/resume-builder.git
cd resume-builder
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📁 Project Structure

```
resume-builder/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Hero.js
│   │   ├── Features.js
│   │   ├── TemplateGallery.js
│   │   ├── Footer.js
│   │   ├── ResumeForm.js
│   │   ├── ResumePreview.js
│   │   ├── AIAssistant.js
│   │   └── templates/
│   │       ├── ModernTemplate.js
│   │       ├── CorporateTemplate.js
│   │       ├── FuturisticTemplate.js
│   │       └── CreativeTemplate.js
│   ├── pages/
│   │   └── ResumeBuilder.js
│   ├── styles/
│   │   └── global.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
├── README.md
└── .gitignore
```

## 🤖 AI Assistant Features

The AI Assistant provides intelligent suggestions:

- **Generate Summary**: Creates a professional career summary based on your profile
- **Improve Objective**: Refines your career objective for better impact
- **Suggest Skills**: Recommends relevant technical and soft skills

## 💾 Local Storage

Resume data is automatically saved to your browser's local storage. Your resume persists even after closing the browser.

## 📥 PDF Download

Click the "Download PDF" button to export your resume as a PDF file with your name as the filename.

## 🌐 Deployment

### Deploy to GitHub Pages

1. **Update `package.json`**:
```json
"homepage": "https://yourusername.github.io/resume-builder/"
```

2. **Install GitHub Pages package**:
```bash
npm install --save-dev gh-pages
```

3. **Add deploy scripts to `package.json`**:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

4. **Deploy**:
```bash
npm run deploy
```

### Deploy to Netlify

1. **Connect your GitHub repository** to Netlify
2. **Set build command**: `npm run build`
3. **Set publish directory**: `build`
4. **Deploy**: Netlify will automatically deploy on every push

### Deploy to Vercel

1. **Connect your GitHub repository** to Vercel
2. **Select React** as the framework
3. **Vercel will automatically detect settings** and deploy

## 🔧 Technologies Used

### Frontend
- **React 18** - UI framework
- **React Icons** - Icon library
- **Framer Motion** - Animation library
- **CSS3** - Styling and effects

### Build Tools
- **Create React App** - Project scaffolding
- **React Scripts** - Build and development scripts

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎓 Learning Resources

- [React Documentation](https://reactjs.org)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Glassmorphism UI](https://glassmorphism.com)
- [Web Design Trends](https://www.awwwards.com)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 🎨 Customization

### Change Color Scheme

Edit `/src/styles/global.css` to modify CSS variables:
```css
:root {
  --primary-dark: #0f0f0f;
  --neon-blue: #00d4ff;
  --neon-purple: #8b00ff;
  /* ... more colors */
}
```

### Add New Template

1. Create a new template file in `/src/components/templates/`
2. Add the template to the templates object in `ResumePreview.js`
3. Update the template selector in `ResumeBuilder.js`

### Modify Resume Sections

Edit the `resumeData` structure in `App.js` to add new sections.

## 🐛 Troubleshooting

### Resume data not saving
- Check if local storage is enabled in your browser
- Clear browser cache and try again

### PDF download not working
- Install html2pdf.js: `npm install html2pdf.js`
- Ensure the resume preview element has the correct ID

### Styling issues
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh the page (Ctrl+F5)

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

## 🙏 Acknowledgments

- Inspired by modern SaaS platforms and AI-powered tools
- Designed with attention to UX/UI best practices
- Built with passion for helping job seekers

## 🎯 Future Enhancements

- [ ] Backend integration with database
- [ ] User authentication and accounts
- [ ] More resume templates
- [ ] Advanced AI features with real AI API
- [ ] Collaboration features
- [ ] Resume analytics and scoring
- [ ] Export to multiple formats (DOCX, TXT)
- [ ] Resume templates gallery with previews

---

**Made with ❤️ for job seekers and developers**

Created: 2024 | Version: 1.0.0
