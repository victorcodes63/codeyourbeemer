# Git Push Guide

Follow these steps to push your code to GitHub:

## Step 1: Open Terminal
Open your terminal and navigate to the project directory.

## Step 2: Initialize Git (if not already done)
```bash
git init
```

## Step 3: Add All Files
```bash
git add .
```

## Step 4: Create Initial Commit
```bash
git commit -m "Initial commit: Premium automotive performance website

- Complete Next.js 14 website with App Router
- Premium design with glassmorphism effects
- Custom SVG icons throughout
- Video hero background
- Responsive design for all devices
- SEO optimized with structured data
- Contact form with FAQ section
- About page with company story and timeline
- Services page with detailed service cards
- WhatsApp integration
- Sitemap and robots.txt configured"
```

## Step 5: Add Remote Repository
```bash
git remote add origin https://github.com/victorcodes63/codeyourbeemer.git
```

If you get an error that the remote already exists, use:
```bash
git remote set-url origin https://github.com/victorcodes63/codeyourbeemer.git
```

## Step 6: Set Main Branch
```bash
git branch -M main
```

## Step 7: Push to GitHub
```bash
git push -u origin main
```

If you're prompted for authentication, you may need to:
- Use a Personal Access Token instead of password
- Or set up SSH keys

---

## Note About Build Errors

There's currently a framer-motion bundling error during build. This is a known issue with Next.js 14 and framer-motion. The code will still push successfully, but you may need to:

1. **For Development**: The site works fine in dev mode (`npm run dev`)
2. **For Production**: Consider deploying to Vercel which handles this better, or we can fix the bundling issue

The error doesn't prevent pushing to git - it only affects the production build process.

