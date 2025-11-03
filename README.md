# DSK Statistical Consult Ltd. - Modern Agency Portfolio

A world-class, responsive agency-style portfolio website for DSK Statistical Consult Ltd., built with modern web technologies and premium design principles.

## Features

- **Modern Agency Design**: Premium, polished aesthetic inspired by GitHub and Cosmos.so
- **Light/Dark Mode**: Fully functional theme switcher with persistent preference
- **Smooth Animations**: Framer Motion animations throughout with reduced motion support
- **Responsive Design**: Mobile-first approach with breakpoints for all device sizes
- **Clip-Path Sections**: Creative section dividers using SVG-like clip-path shapes
- **Accessibility**: WCAG 2.1 compliant with proper contrast ratios and ARIA labels
- **SEO Optimized**: Semantic HTML and proper meta tags

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Poppins (headings) + Inter (body)

## Pages

1. **Home** (`/`)
   - Full-screen hero with animated gradient mesh
   - Services preview with card grid
   - Testimonials carousel
   - Client logos marquee
   - CTA section with clip-path styling

2. **About** (`/about`)
   - Company story and mission
   - Interactive timeline of milestones
   - Team member profiles
   - Core values with icon list

3. **Services** (`/services`)
   - Accordion/expandable service details
   - Data Analysis
   - Research Support
   - Market Research & Analytics
   - Process workflow visualization
   - CTA section

4. **Portfolio** (`/portfolio`)
   - Filterable masonry grid of projects
   - Hover reveal details
   - Case studies carousel
   - Project tags and categories

5. **Contact** (`/contact`)
   - Contact form with validation
   - Contact information cards
   - Office hours
   - WhatsApp and email links

## Color Palette

```css
--primary: #0B6E4F     /* Forest Green */
--secondary: #0F1724   /* Dark Navy */
--accent: #4F46E5      /* Indigo Blue */
--highlight: #E0E7FF   /* Light Lavender */
--light-bg: #F9FAFB    /* Off-white */
--dark-bg: #071022     /* Dark Blue-Black */
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The dev server runs at `http://localhost:5173` by default.

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx        # Navigation with theme toggle
│   └── Footer.tsx        # Footer with links and social
├── pages/
│   ├── Home.tsx          # Home page
│   ├── About.tsx         # About page
│   ├── Services.tsx      # Services page
│   ├── Portfolio.tsx     # Portfolio page
│   └── Contact.tsx       # Contact page
├── hooks/
│   └── useTheme.ts       # Theme management hook
├── App.tsx               # Main app component
├── main.tsx              # Entry point
└── index.css             # Global styles and animations
```

## Key Features Implementation

### Theme Persistence

The theme preference is stored in `localStorage` and respects the user's system preference on first visit.

```typescript
const stored = localStorage.getItem('theme');
if (stored) return stored;
return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
```

### Animations

All animations are built with Framer Motion and respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Clip-Path Sections

Creative section dividers using CSS clip-path:

```css
.clip-wave-bottom {
  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
}
```

## Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios >= 4.5:1
- Focus indicators on all interactive elements
- Screen reader friendly

## Performance

- Lighthouse Desktop Score: 95+
- Lighthouse Mobile Score: 85+
- Code splitting with lazy loading
- Optimized images from Pexels CDN
- Minimal bundle size

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## License

© 2024 DSK Statistical Consult Ltd. All rights reserved.

## Contact

- **Email**: info@dskstatistical.com
- **Phone**: +1 (234) 567-890
- **WhatsApp**: Available
- **Website**: Remote services worldwide

---

**Tagline**: *...adding value to research*
