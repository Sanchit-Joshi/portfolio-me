# 🚀 Modern React Portfolio

A beautiful, modern portfolio website built with React, TypeScript, Styled Components, Framer Motion, and GSAP.

## ✨ Features

- 🎨 **Dark/Light Theme Toggle** - Seamless theme switching with persistent preferences
- 🏝️ **Island Navbar** - Floating navigation with smooth scrolling and active states
- ✨ **Modern Animations** - Powered by Framer Motion and GSAP
- 📱 **Fully Responsive** - Optimized for all screen sizes
- ⚡ **Loading Screen** - Animated intro on first visit
- 🔝 **Scroll to Top** - Smooth scroll button for easy navigation
- 💅 **Styled Components** - Component-scoped styling with theme support
- 🎭 **Smooth Transitions** - Professional animations throughout

## 🛠️ Tech Stack

- **React 19** - Latest React version
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Styled Components** - CSS-in-JS styling
- **Framer Motion** - Production-ready animation library
- **GSAP** - Professional-grade animations
- **React Icons** - Beautiful icon library

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Project Structure

```
src/
├── components/
│   ├── About.tsx          # About section with GSAP animations
│   ├── Contact.tsx        # Contact form
│   ├── Footer.tsx         # Footer with social links
│   ├── Home.tsx           # Hero section with typing effect
│   ├── IslandNavbar.tsx   # Floating navigation bar
│   ├── LoadingScreen.tsx  # Animated loading screen
│   ├── Projects.tsx       # Project showcase
│   ├── ScrollToTop.tsx    # Scroll to top button
│   └── Services.tsx       # Services section
├── context/
│   └── ThemeContext.tsx   # Theme management
├── styles/
│   ├── GlobalStyles.ts    # Global CSS styles
│   └── theme.ts           # Theme configuration
├── App.tsx                # Main app component
└── main.tsx               # App entry point
```

## 🎨 Customization

### Update Your Information

1. **Personal Info** - Edit `src/components/Home.tsx`
2. **About Content** - Edit `src/components/About.tsx`
3. **Projects** - Edit the `projects` array in `src/components/Projects.tsx`
4. **Services** - Edit the `services` array in `src/components/Services.tsx`
5. **Contact Details** - Edit `src/components/Contact.tsx`

### Theme Colors

Edit `src/styles/theme.ts` to customize colors.

### Add Your Images

Place your images in the `public/images/` folder.

## 📝 License

MIT License - Feel free to use this project for your portfolio!

---

**Built with ❤️ by Amine**
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
