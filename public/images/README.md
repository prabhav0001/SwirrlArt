# Image Placeholders

This folder should contain your resin art images. The website currently uses gradient placeholders.

## Required Images

### Homepage
- `hero-image.jpg` - Main hero image (1:1 aspect ratio, min 1200x1200px)
- `artist-photo.jpg` - Your photo for the about preview section (4:5 aspect, min 800x1000px)

### Gallery Items
Add images for your artwork with these names:
- `ocean-dreams.jpg`
- `golden-sunset.jpg`
- `purple-haze.jpg`
- `coral-waves.jpg`
- `midnight-ocean.jpg`
- `rose-garden.jpg`
- `emerald-mist.jpg`
- `golden-hour.jpg`
- `arctic-breeze.jpg`
- `sunset-boulevard.jpg`
- `lavender-fields.jpg`
- `turquoise-dream.jpg`

### About Page
- `about-artist.jpg` - Full-size artist photo (4:5 aspect, min 1000x1250px)

### SEO
- `og-image.jpg` - Open Graph image for social sharing (1200x630px)

## Image Guidelines

### Format
- Use **JPG** for photos (better compression)
- Use **WebP** for even better compression (modern browsers)
- Use **PNG** only if transparency is needed

### Size
- **Hero images**: 1200-2000px on longest side
- **Gallery images**: 1000-1500px on longest side
- **Thumbnails**: Generated automatically by Astro

### Optimization
Before uploading, compress images using:
- [TinyPNG](https://tinypng.com/)
- [Squoosh](https://squoosh.app/)
- [ImageOptim](https://imageoptim.com/) (Mac)

### Naming
- Use lowercase letters
- Use hyphens (not underscores or spaces)
- Be descriptive: `ocean-blue-wall-art.jpg` not `img001.jpg`

## Quick Start

1. Add your images to this folder
2. Update image paths in the page files:
   - `/src/pages/index.astro` - Homepage
   - `/src/pages/gallery.astro` - Gallery page
   - `/src/pages/gallery/[id].astro` - Product pages
   - `/src/pages/about.astro` - About page

## Using Astro Image Component (Optional)

For even better optimization, use Astro's Image component:

```astro
---
import { Image } from 'astro:assets';
import myImage from '../assets/my-image.jpg';
---

<Image src={myImage} alt="Description" />
```

This provides:
- Automatic optimization
- Responsive images
- WebP conversion
- Lazy loading
