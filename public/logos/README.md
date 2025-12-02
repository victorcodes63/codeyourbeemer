# Logos Directory

This directory contains all logo assets for the CodeYourBeemer website.

## Supported Formats

- **SVG** (recommended) - Scalable vector graphics for crisp display at any size
- **PNG** - Raster images with transparency
- **WebP** - Modern format with better compression

## Logo Files

Place your logo files here with the following naming convention:

- `logo.svg` - Main logo (SVG format recommended)
- `logo.png` - Main logo (PNG fallback)
- `logo-dark.svg` - Dark mode variant (if needed)
- `logo-light.svg` - Light mode variant (if needed)
- `favicon.ico` - Browser favicon (can also go in root public folder)

## Usage in Components

To use a logo in your components:

```tsx
import Image from "next/image";

<Image
  src="/logos/logo.svg"
  alt="CodeYourBeemer Logo"
  width={120}
  height={40}
  priority
/>
```

## Current Implementation

The Navbar component currently uses a text-based logo. To switch to an image logo:

1. Add your logo file to this directory
2. Uncomment the logo Image component in `components/Navbar.tsx`
3. Update the file path if using a different filename

