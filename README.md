# CodeYourBeemer - Premium Automotive Performance Website

A world-class, premium website for CodeYourBeemer - Nairobi's premier destination for German automotive performance tuning, diagnostics, and custom modifications.

## 🚀 Features

- **Premium Design** - Modern, sophisticated UI with glassmorphism effects
- **Video Hero** - Dynamic video background with parallax effects
- **Custom SVG Icons** - Unique, brand-specific iconography
- **Smooth Animations** - Framer Motion and GSAP ScrollTrigger for engaging interactions
- **Responsive Design** - Mobile-first approach, fully responsive across all devices
- **SEO Optimized** - Complete metadata, structured data, sitemap, and robots.txt
- **Performance Focused** - Optimized images, lazy loading, and efficient animations

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **GSAP** - Advanced scroll animations
- **Lucide React** - Icon library (with custom SVG icons)

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── contact/          # Contact page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Hero.tsx           # Hero section with video
│   ├── Navbar.tsx         # Navigation bar
│   ├── Footer.tsx         # Footer component
│   └── ...                # Other components
├── public/               # Static assets
│   ├── images/           # Image assets
│   ├── logos/            # Brand logos
│   └── video/            # Video assets
└── hooks/                # Custom React hooks
```

## 🎨 Design System

### Colors
- **M Blue**: `#0066B1`
- **M Light Blue**: `#00AEEF`
- **M Red**: `#ED1C24`
- **Carbon Black**: `#0A0A0C`
- **Graphite Grey**: `#1B1D21`
- **Pearl White**: `#F5F5F7`

### Typography
- **Font**: Instrument Sans (Google Fonts)
- **Weights**: 400-700

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/victorcodes63/codeyourbeemer.git
cd codeyourbeemer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📝 Pages

- **/** - Home page with hero, services preview, featured builds, testimonials
- **/about** - About page with company story, mission, team, timeline, facility
- **/services** - Services page with detailed service cards
- **/contact** - Contact page with form, map, and FAQ

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific variables:
```env
NEXT_PUBLIC_SITE_URL=https://codeyourbeemer.com
```

### Update Domain URLs
Before deploying, update these files with your actual domain:
- `app/sitemap.ts`
- `app/robots.ts`
- `components/StructuredDataScript.tsx`
- `app/layout.tsx` (metadataBase)

## 📦 Deployment

The site can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any Node.js hosting**

See `PRE-DEPLOYMENT-CHECKLIST.md` for detailed deployment steps.

## 📄 License

Private project - All rights reserved

## 👤 Contact

CodeYourBeemer
- Location: ICD Rd, Nairobi, Kenya
- Phone: 0113 366384
- Instagram: @codeyourbeemer
