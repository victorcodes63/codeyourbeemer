# Quick Start Guide

## 🚀 Getting Started

1. **Install dependencies** (already done):
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
CodeYourBeemer/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with Navbar & Footer
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── catalogue/         # Catalogue page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── Navbar.tsx         # Floating navigation
│   ├── Hero.tsx           # Hero section with M stripe
│   ├── ServicesGrid.tsx   # Interactive services grid
│   ├── CatalogueGrid.tsx # Product catalogue
│   └── ...                # Other components
├── hooks/                 # Custom React hooks
└── tailwind.config.ts     # Tailwind configuration
```

## 🎨 Key Features Implemented

✅ **BMW M Color Palette** - All exact colors configured
✅ **Inter Font** - Google Fonts integration
✅ **Framer Motion** - Smooth animations throughout
✅ **GSAP ScrollTrigger** - Horizontal scrolling & parallax
✅ **Glassmorphism UI** - Modern glass effects
✅ **3D Tilt Effects** - Magnetic hover on service cards
✅ **Responsive Design** - Mobile-first approach
✅ **SEO Optimized** - Complete metadata
✅ **Accessibility** - Reduced motion support

## 🎯 Pages

- **/** - Home with hero, brands, services preview, horizontal scroller, stats
- **/about** - Company story with timeline
- **/services** - Full services grid with interactive cards
- **/catalogue** - Performance parts with brand filters
- **/contact** - Booking form with WhatsApp integration

## 🔧 Customization

### Colors
Edit `tailwind.config.ts` to modify the BMW M color palette.

### Content
- Update service descriptions in `components/ServicesGrid.tsx`
- Modify products in `components/CatalogueGrid.tsx`
- Edit contact information in `components/ContactForm.tsx`

### Animations
- Adjust animation timings in component files
- Modify GSAP ScrollTrigger settings in `HorizontalScroller.tsx`

## 📱 Testing

Test on multiple devices:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

1. **Build for production**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

3. **Deploy to Vercel** (recommended):
   - Connect your GitHub repository
   - Vercel will auto-detect Next.js
   - Deploy with one click

## 📝 Notes

- Images are using Unsplash placeholders - replace with actual product images
- WhatsApp number is placeholder - update in `components/ContactForm.tsx` and `components/Footer.tsx`
- Contact form submission needs backend integration
- Product data is static - connect to CMS/database for production

---

**Built with precision for automotive excellence** 🏎️

