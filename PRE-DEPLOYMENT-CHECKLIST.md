# Pre-Deployment Checklist

## ✅ SEO Improvements

### Completed
- [x] Basic metadata in root layout
- [x] Sitemap.xml generated (`app/sitemap.ts`)
- [x] Robots.txt configured (`app/robots.ts`)
- [x] Structured data (JSON-LD) for organization
- [x] Open Graph and Twitter Card metadata
- [x] Page-specific metadata for About, Contact pages

### To Do Before Deploy
- [ ] **Update domain URLs** in:
  - `app/sitemap.ts` - Replace `https://codeyourbeemer.com` with actual domain
  - `app/robots.ts` - Replace `https://codeyourbeemer.com` with actual domain
  - `components/StructuredData.tsx` - Replace URLs with actual domain
- [ ] **Add Open Graph images** - Create and add OG images (1200x630px) to metadata
- [ ] **Add favicon** - Create favicon.ico and add to `app/` directory
- [ ] **Verify all images have alt text** - Check all Image components
- [ ] **Add canonical URLs** - Add canonical tags to prevent duplicate content

## 📱 Mobile Responsiveness

### Checklist
- [x] Responsive navigation (mobile menu)
- [x] Touch-friendly button sizes (min 44x44px)
- [x] Responsive typography (text scales properly)
- [x] Grid layouts adapt to mobile
- [x] Horizontal scroll sections work on mobile
- [ ] **Test on real devices** - iPhone, Android, tablets
- [ ] **Test landscape orientation**
- [ ] **Verify WhatsApp button is accessible on mobile**
- [ ] **Check form inputs on mobile** - Ensure proper keyboard types

### Potential Issues to Review
- Hero video may need mobile fallback image
- Horizontal scroller may need touch improvements
- Testimonials scroll animation on mobile
- Services preview sticky sidebar on mobile

## ♿ Accessibility

### Completed
- [x] ARIA labels on navigation
- [x] Semantic HTML structure
- [x] Alt text on most images
- [x] Keyboard navigation support

### To Improve
- [ ] **Add skip to main content link**
- [ ] **Improve focus indicators** - Ensure all interactive elements have visible focus states
- [ ] **Add loading states** - Show loading indicators for async operations
- [ ] **Color contrast** - Verify all text meets WCAG AA standards (4.5:1 ratio)
- [ ] **Screen reader testing** - Test with screen readers

## ⚡ Performance

### Optimizations Needed
- [ ] **Image optimization** - Ensure all images use Next.js Image component
- [ ] **Lazy load below-fold images** - Add `loading="lazy"` where appropriate
- [ ] **Optimize video** - Compress hero video or add poster image
- [ ] **Code splitting** - Verify dynamic imports for heavy components
- [ ] **Font loading** - Add `font-display: swap` to prevent FOIT
- [ ] **Remove unused dependencies** - Audit package.json

### Performance Checklist
- [ ] Run Lighthouse audit (aim for 90+ scores)
- [ ] Test Core Web Vitals (LCP, FID, CLS)
- [ ] Optimize bundle size
- [ ] Enable compression (gzip/brotli)

## 🔒 Security & Best Practices

### Checklist
- [ ] **Environment variables** - Move sensitive data to `.env.local`
- [ ] **HTTPS** - Ensure SSL certificate is configured
- [ ] **Content Security Policy** - Add CSP headers
- [ ] **XSS protection** - Sanitize user inputs in contact form
- [ ] **Rate limiting** - Add rate limiting to contact form submissions
- [ ] **Error handling** - Add proper error boundaries
- [ ] **404 page** - ✅ Created (`app/not-found.tsx`)

## 📝 Content & Copy

### Review Needed
- [ ] **Proofread all content** - Check for typos and grammar
- [ ] **Verify contact information** - Phone, email, address
- [ ] **Update social media links** - Ensure Instagram link is correct
- [ ] **Review service descriptions** - Ensure accuracy
- [ ] **Check opening hours** - Verify times are correct

## 🧪 Testing

### Before Deploy
- [ ] **Test all navigation links** - Ensure all routes work
- [ ] **Test contact form** - Verify form submission works
- [ ] **Test WhatsApp button** - Verify link opens correctly
- [ ] **Test on multiple browsers** - Chrome, Firefox, Safari, Edge
- [ ] **Test on multiple devices** - Desktop, tablet, mobile
- [ ] **Test form validation** - Ensure required fields work
- [ ] **Test error states** - What happens if form fails?

## 🚀 Deployment Preparation

### Build & Deploy
- [ ] **Run production build** - `npm run build` (should complete without errors)
- [ ] **Test production build** - `npm start` and verify locally
- [ ] **Set up hosting** - Vercel, Netlify, or other platform
- [ ] **Configure environment variables** - Add to hosting platform
- [ ] **Set up custom domain** - Configure DNS
- [ ] **Set up analytics** - Google Analytics or similar
- [ ] **Set up monitoring** - Error tracking (Sentry, etc.)

## 📋 Post-Deployment

### After Going Live
- [ ] **Submit sitemap to Google Search Console**
- [ ] **Submit sitemap to Bing Webmaster Tools**
- [ ] **Verify Google Analytics is tracking**
- [ ] **Test all forms and CTAs**
- [ ] **Monitor error logs**
- [ ] **Check page speed** - Run PageSpeed Insights
- [ ] **Set up backups** - Regular backups of content/data

## 🔧 Configuration Files

### Files to Review/Update
- [ ] `next.config.js` - Verify image domains
- [ ] `package.json` - Review dependencies
- [ ] `.gitignore` - Ensure sensitive files are ignored
- [ ] `tailwind.config.ts` - Verify all custom colors
- [ ] `tsconfig.json` - TypeScript configuration

## 📞 Contact Form Backend

### Important
- [ ] **Set up form submission handler** - Currently form only logs to console
- [ ] **Add email service** - SendGrid, Resend, or similar
- [ ] **Add form validation** - Server-side validation
- [ ] **Add success/error messages** - User feedback
- [ ] **Add spam protection** - reCAPTCHA or similar

---

## Quick Commands

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Run linting
npm run lint

# Check TypeScript errors
npx tsc --noEmit
```

---

**Note**: Update this checklist as you complete items and add any project-specific requirements.

