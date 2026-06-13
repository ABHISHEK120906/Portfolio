# 🎯 Abhishek Mutthalkar - Portfolio Website

A modern, responsive portfolio website with advanced 3D effects, smooth animations, and interactive features.

## 📁 Project Structure

```
Portfolio/
├── index.html                 # Main HTML file
├── css/
│   ├── styles.css            # Main stylesheet (variables, layouts, components)
│   └── animations.css        # Animation definitions and keyframes
├── js/
│   ├── effects.js            # 3D effects using Three.js
│   ├── main.js               # Core functionality (typewriter, counters, modals)
│   ├── animations.js         # Animation controller logic
│   └── scrollEffects.js      # Advanced scroll animations
├── public/
│   ├── images/
│   │   └── profile.jpg       # Profile photo
│   └── certificates/         # Certificate images
└── README.md                 # This file
```

## 🚀 Getting Started

1. **Open the website:**
   - Open `index.html` in a web browser
   - The website works without any build process

2. **No dependencies required** - All libraries are loaded via CDN:
   - Tailwind CSS
   - AOS (Animate On Scroll)
   - Three.js (for 3D effects)
   - Inter Font (Google Fonts)

## 📦 Key Features

### 3D Effects (`js/effects.js`)
- Three.js particle system with animated particles
- Interactive camera following mouse movement
- Rotating particle network visualization
- Smooth animation loops

### Core Functionality (`js/main.js`)
- **Typewriter Effect**: Cycling text animation in hero section
- **Count-up Animation**: Animated number counters for stats
- **Visitor Counter**: Real-time visitor count from countapi.xyz
- **Image Fallbacks**: Gradient placeholders if images fail to load
- **Certificate Modal**: Lightbox modal for viewing certificates
- **Mobile Menu**: Responsive hamburger navigation
- **Form Handling**: Contact form submission handling

### Animation Controller (`js/animations.js`)
- Hover effects on cards, buttons, and skill tags
- Scroll-triggered animations
- Stagger animations for grid items
- Scroll progress bar
- Smooth scroll behavior
- Section visibility tracking with active nav highlighting

### Scroll Effects (`js/scrollEffects.js`)
- Parallax scrolling
- Mouse follow effects
- Scroll velocity detection
- Element blur on scroll
- Opacity gradient transitions
- Sticky element scroll triggers
- Text scaling on scroll

### Styling (`css/styles.css`)
- CSS variables for colors and transitions
- Glassmorphism design pattern
- Responsive grid layouts
- Dark theme with gradient accents
- Smooth transitions and hover states

### Animations (`css/animations.css`)
- Keyframe animations (fade, slide, rotate, bounce, etc.)
- AOS (Animate on Scroll) integration
- Animation delays for staggered effects
- Reduced motion preferences support

## 🎨 Design System

### Colors
```css
--color-primary: #7c3aed;        /* Violet */
--color-secondary: #2563eb;      /* Blue */
--color-accent-1: #22d3ee;       /* Cyan */
--color-accent-2: #f59e0b;       /* Amber */
--color-accent-3: #ef4444;       /* Red */
```

### Typography
- Font: Inter (from Google Fonts)
- Sizes: Responsive with breakpoints at 640px, 768px, 1024px

### Spacing
- Uses consistent 0.5rem increments (8px base unit)
- Responsive padding and margins

## 🔧 Debugging Guide

### Issue: 3D Background not showing
**File:** `js/effects.js`
- Check browser console for Three.js errors
- Verify canvas element exists with id `bgCanvas`
- Check if Three.js CDN is loaded

### Issue: Typewriter not working
**File:** `js/main.js` → `initTypewriter()`
- Verify element with id `typewriter` exists
- Check console for JavaScript errors
- Ensure strings array in `initTypewriter()` is properly formatted

### Issue: Count-up animations not triggering
**File:** `js/main.js` → `initCountUp()`
- Ensure elements have class `count-up` and `data-target` attribute
- Check IntersectionObserver support in browser
- Verify threshold value (0.5) is appropriate

### Issue: Images not loading
**File:** `js/main.js` → `initImageFallbacks()`
- Check image paths are correct
- Verify image files exist in `public/images/` and `public/certificates/`
- Fallback gradient will display if images fail

### Issue: Mobile menu not working
**File:** `js/main.js` → `initMobileMenu()`
- Check hamburger element exists with id `hamburger`
- Verify nav-menu element exists with id `navMenu`
- Check CSS mobile breakpoint (1024px)

### Issue: Animations not smooth
**File:** `css/animations.css`
- Check browser supports CSS animations
- Verify hardware acceleration is enabled
- Check for conflicting CSS properties

### Issue: Visitor counter showing "—"
**File:** `js/main.js` → `initVisitorCounter()`
- Check internet connection
- Verify countapi.xyz endpoint is accessible
- API call is in try-catch, check console for errors

### Issue: Modal not opening
**File:** `js/main.js` → `initCertificateModal()`
- Ensure modal element exists with id `certModal`
- Check certificate images exist with class `cert-img`
- Verify modal CSS is loaded

## 🎯 Section Breakdown

### Hero Section
- Profile image with animated rotating border
- Typewriter effect with multiple strings
- Stats grid with count-up animations
- Visitor counter
- Call-to-action buttons

### About Section
- Profile image with gradient frame
- Achievement cards with glassmorphism
- Responsive layout changes at breakpoints

### Skills Section
- Two-panel layout for development and analytics skills
- Interactive skill tags with hover effects
- Staggered animations on scroll

### Projects Section
- Three-column grid with project cards
- Status badges (Live/In Development)
- Links to live projects
- Hover lift effect

### Certificates Section
- Responsive grid layout (1-2-3 columns)
- Image modal viewer
- Category badges (Industry/Cybersecurity/Technical/Hackathon)
- Gradient fallback for missing images

### Contact Section
- Social media links
- Contact form with validation
- Responsive two-column layout

### Footer
- Copyright and branding
- Social links
- Responsive footer layout

## 📱 Responsive Breakpoints

- **Mobile:** 0-640px
- **Tablet:** 640px-1024px
- **Desktop:** 1024px+

## ⚙️ Performance Optimization

- Lazy loading via Intersection Observer
- Passive event listeners for scroll
- CSS animations (hardware-accelerated)
- Optimized Three.js particle count
- Minimal DOM manipulation

## 🛠️ Troubleshooting Checklist

- [ ] All CSS files are loaded
- [ ] All JS files are loaded in correct order
- [ ] Three.js CDN is accessible
- [ ] AOS.js CDN is accessible
- [ ] Google Fonts are loaded
- [ ] Image paths are correct
- [ ] Modal IDs match HTML
- [ ] Form IDs match input fields
- [ ] Browser console shows no errors
- [ ] Responsive layout works on mobile

## 📝 Code Style

- Consistent indentation (2 spaces)
- BEM naming convention for CSS classes
- Clear commenting for complex sections
- Organized JavaScript with class-based structure

## 🚀 Future Enhancements

- Add more 3D effects
- Implement blog section
- Add dark/light mode toggle
- Add more certificate images
- Implement email backend for contact form
- Add resume download functionality
- Add more interactive visualizations

## 📧 Contact

- Email: abhishekmutthalkar10@gmail.com
- GitHub: https://github.com/ABHISHEK120906
- LinkedIn: https://www.linkedin.com/in/abhishek-mutthalkar-93726b377

---

**Built with ❤️ using vanilla JavaScript, CSS, and Three.js**
