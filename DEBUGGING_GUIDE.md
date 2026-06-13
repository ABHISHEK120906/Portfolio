# 🔍 Debugging Checklist & Troubleshooting Guide

## ✅ Pre-Launch Checklist

### Step 1: File Verification
- [ ] `index.html` exists in root directory
- [ ] `css/styles.css` exists
- [ ] `css/animations.css` exists
- [ ] `js/effects.js` exists
- [ ] `js/main.js` exists
- [ ] `js/animations.js` exists
- [ ] `js/scrollEffects.js` exists
- [ ] `public/images/` directory exists
- [ ] `public/certificates/` directory exists

### Step 2: Browser Console Check
Open DevTools (F12) → Console and verify:
- [ ] No red errors on page load
- [ ] No warnings about missing resources
- [ ] CDN libraries loaded (AOS, Three.js)
- [ ] Network tab shows all files downloaded

### Step 3: Visual Checks
- [ ] Website loads without 404s
- [ ] Navigation bar appears at top
- [ ] Hero section shows profile ring animation
- [ ] 3D background visible (canvas element active)
- [ ] All sections render correctly
- [ ] Mobile menu toggles on small screens
- [ ] Footer displays at bottom

### Step 4: Feature Testing
- [ ] Typewriter text changes
- [ ] Scroll animates numbers
- [ ] Visitor counter shows a number
- [ ] Modal opens when clicking certificates
- [ ] Form validates inputs
- [ ] Mobile hamburger menu works
- [ ] Smooth scroll works on nav links

---

## 🐛 Common Issues & Solutions

### Issue 1: 3D Background Not Showing

**Symptoms:**
- Black/transparent canvas where 3D should be
- No animated particles visible
- Canvas element present but blank

**File:** `js/effects.js`

**Debugging Steps:**
```javascript
// In browser console:
// 1. Check if Three.js loaded
console.log(THREE);  // Should show Three.js object

// 2. Check if canvas exists
console.log(document.getElementById('bgCanvas'));  // Should show canvas element

// 3. Check for errors
// Open Console tab and look for red errors starting with "THREE"
```

**Solutions:**
1. **CDN not loaded:** Check internet connection, verify CDN URLs in `index.html`
   ```html
   <!-- Verify these lines in index.html head: -->
   <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
   ```

2. **WebGL not supported:** Test browser WebGL support
   ```javascript
   console.log(window.WebGLRenderingContext);  // Should not be undefined
   ```

3. **Canvas context error:** Force reload (Ctrl+Shift+R)

4. **GPU disabled:** Enable hardware acceleration in browser settings

---

### Issue 2: Typewriter Effect Not Working

**Symptoms:**
- Text doesn't change
- Stays on first string
- Rapid text flickering

**File:** `js/main.js` → Lines 20-60

**Debugging Steps:**
```javascript
// Check if typewriter element exists
const typewriter = document.getElementById('typewriter');
console.log(typewriter);  // Should show element, not null

// Check if text is changing
// Open Elements tab and watch the #typewriter element
// As you scroll, text content should change
```

**Solutions:**
1. **Element ID wrong:** In `index.html`, ensure there's an element with `id="typewriter"`
   ```html
   <div id="typewriter">Full Stack Developer</div>
   ```

2. **Strings array empty:** Check if strings in `initTypewriter()` are defined
   ```javascript
   const strings = ['String1', 'String2', 'String3', 'String4'];  // Required
   ```

3. **Timer issue:** Check browser's timer functions work
   ```javascript
   setTimeout(() => console.log("Timer works"), 100);
   ```

4. **CSS hiding text:** Check if CSS is hiding the text
   ```css
   /* Look for these that might hide the element: */
   display: none;
   opacity: 0;
   color: transparent;
   font-size: 0;
   ```

---

### Issue 3: Count-up Animation Not Triggering

**Symptoms:**
- Numbers stay at 0
- Animation doesn't start on scroll
- Numbers display but don't count

**File:** `js/main.js` → Lines 63-95

**Debugging Steps:**
```javascript
// Check for count-up elements
const elements = document.querySelectorAll('.count-up');
console.log('Found count-up elements:', elements.length);  // Should be > 0

// Check data-target values
elements.forEach(el => console.log(el.dataset.target));

// Check IntersectionObserver support
console.log('IntersectionObserver:', typeof IntersectionObserver);  // Should be 'function'
```

**Solutions:**
1. **HTML elements missing:** Ensure elements have correct classes and attributes
   ```html
   <!-- Must have class="count-up" and data-target="NUMBER" -->
   <span class="count-up" data-target="3"></span>
   ```

2. **Intersection threshold wrong:** Edit `initCountUp()` threshold
   ```javascript
   observer = new IntersectionObserver(callback, { threshold: 0.5 });  // Adjust 0.5 value
   ```

3. **Animation duration too fast:** Increase duration in `animateCountUp()`
   ```javascript
   const duration = 2000;  // Increase this millisecond value
   ```

4. **Browser doesn't support IntersectionObserver:** Add polyfill or fallback
   ```javascript
   if (typeof IntersectionObserver === 'undefined') {
       console.warn('IntersectionObserver not supported');
   }
   ```

---

### Issue 4: Images Not Loading (Showing Fallback)

**Symptoms:**
- Gradient placeholder shows instead of image
- Profile image shows colored square
- Certificate images missing

**File:** `js/main.js` → Lines 120-140

**Debugging Steps:**
```javascript
// Check image paths
const profileImg = document.getElementById('profileImg');
console.log(profileImg.src);  // Should show correct path

// Check if file exists
// In DevTools Network tab, click on image request
// Status should be 200, not 404

// Check file size
// If 0 bytes, file doesn't exist or is corrupted
```

**Solutions:**
1. **File path wrong:** Verify correct path in `index.html`
   ```html
   <!-- Should be exactly: -->
   <img id="profileImg" src="public/images/profile.jpg" alt="Abhishek Mutthalkar">
   ```

2. **File doesn't exist:** Check `public/images/` directory contains `profile.jpg`
   ```bash
   # Terminal command to verify:
   # ls -la public/images/
   ```

3. **File format unsupported:** Try JPG, PNG, or WebP
   ```html
   <!-- Try multiple formats: -->
   <img src="public/images/profile.webp" onerror="this.src='public/images/profile.png'">
   ```

4. **CORS issue (if hosted on server):** Ensure server sends correct CORS headers
   ```
   # Server should include:
   Access-Control-Allow-Origin: *
   ```

---

### Issue 5: Modal Not Opening

**Symptoms:**
- Clicking certificate doesn't open modal
- Modal stays hidden
- Error in console

**File:** `js/main.js` → Lines 142-175

**Debugging Steps:**
```javascript
// Check if modal element exists
const modal = document.getElementById('certModal');
console.log(modal);  // Should show element

// Check if cert images exist
const certImages = document.querySelectorAll('.cert-img');
console.log('Certificate images:', certImages.length);  // Should be > 0

// Manually test modal
// In console:
document.getElementById('certModal').classList.add('active');  // Should show
document.getElementById('certModal').classList.remove('active');  // Should hide
```

**Solutions:**
1. **Modal element missing:** Add to `index.html`
   ```html
   <div id="certModal" class="modal">
       <div class="modal-content">
           <img id="modalImage" src="" alt="">
           <button id="modalClose">&times;</button>
       </div>
   </div>
   ```

2. **CSS display issue:** Check `css/styles.css` for modal display
   ```css
   #certModal {
       display: none;  /* Required */
   }
   #certModal.active {
       display: flex;  /* Shows when active class added */
   }
   ```

3. **Image selector wrong:** Verify class name in HTML
   ```html
   <!-- Certificates must have class="cert-img" -->
   <img class="cert-img" src="public/certificates/cert.jpg" alt="Certificate">
   ```

4. **Event listener not attached:** Check JavaScript runs
   ```javascript
   // In console at page load:
   console.log(document.querySelectorAll('.cert-img'));  // Should show images
   ```

---

### Issue 6: Mobile Menu Not Working

**Symptoms:**
- Hamburger button doesn't toggle menu
- Menu always visible or always hidden
- Menu doesn't close on link click

**File:** `js/main.js` → Lines 177-200

**Debugging Steps:**
```javascript
// Check hamburger element
const hamburger = document.getElementById('hamburger');
console.log(hamburger);  // Should show button

// Check nav menu element
const navMenu = document.getElementById('navMenu');
console.log(navMenu);  // Should show nav container

// Test toggle manually
hamburger.click();  // Should toggle menu open/close
```

**Solutions:**
1. **IDs don't match HTML:** Verify in `index.html`
   ```html
   <button id="hamburger" class="hamburger">
       <span></span>
       <span></span>
       <span></span>
   </button>
   <nav id="navMenu" class="nav-menu">
       <!-- Links here -->
   </nav>
   ```

2. **CSS hiding menu:** Check `css/styles.css`
   ```css
   .nav-menu {
       display: none;  /* For mobile */
   }
   .nav-menu.active {
       display: flex;  /* Shows when active */
   }
   ```

3. **Mobile breakpoint wrong:** Adjust in CSS
   ```css
   @media (min-width: 1024px) {
       .nav-menu {
           display: flex;  /* Always show on desktop */
       }
   }
   ```

4. **Click handler not attaching:** Check JavaScript is running
   ```javascript
   document.addEventListener('DOMContentLoaded', () => {
       // Initialization code should run here
   });
   ```

---

### Issue 7: Animations Not Smooth (Janky)

**Symptoms:**
- Animations stutter or skip frames
- Scroll animations feel choppy
- 60 FPS not maintained

**Files:** `css/animations.css`, `js/animations.js`, `js/scrollEffects.js`

**Debugging Steps:**
```javascript
// Check Performance tab in DevTools
// 1. Open DevTools → Performance
// 2. Click record
// 3. Scroll and interact
// 4. Stop recording
// 5. Look for red warnings (jank)

// Check frame rate
// Typical smooth: 60 FPS (16.6ms per frame)
// Acceptable: 30+ FPS
```

**Solutions:**
1. **Too many animations:** Disable some animations in CSS
   ```css
   /* Comment out animations causing issues */
   /* animation: fadeUp 0.8s ease-out; */
   ```

2. **Scroll listeners too frequent:** Add throttling in JavaScript
   ```javascript
   // Throttle scroll events
   let ticking = false;
   window.addEventListener('scroll', () => {
       if (!ticking) {
           requestAnimationFrame(() => {
               // Animation code here
               ticking = false;
           });
           ticking = true;
       }
   }, { passive: true });
   ```

3. **Heavy 3D effects:** Reduce particle count in `js/effects.js`
   ```javascript
   // Line ~40: Reduce particle count
   const geometry = new THREE.BufferGeometry();
   geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
   // Reduce positions array size from 100 to 50
   ```

4. **Missing GPU acceleration:** Check CSS
   ```css
   /* Add will-change for animated elements */
   .animated-element {
       will-change: transform;
       transform: translateZ(0);  /* Enable GPU acceleration */
   }
   ```

5. **Reduce motion preference:** Respect browser setting
   ```css
   @media (prefers-reduced-motion: reduce) {
       * {
           animation: none !important;
       }
   }
   ```

---

### Issue 8: Form Not Submitting

**Symptoms:**
- Form doesn't send data
- No console output
- No success message

**File:** `js/main.js` → Lines 202-225

**Debugging Steps:**
```javascript
// Check form element exists
const form = document.getElementById('contactForm');
console.log(form);  // Should show form element

// Test form submission
// In console:
form.dispatchEvent(new Event('submit'));

// Check form values
console.log(document.getElementById('name').value);
console.log(document.getElementById('email').value);
console.log(document.getElementById('message').value);
```

**Solutions:**
1. **Form ID wrong:** Verify in HTML
   ```html
   <form id="contactForm">
       <input id="name" type="text" placeholder="Your Name">
       <input id="email" type="email" placeholder="Your Email">
       <textarea id="message" placeholder="Your Message"></textarea>
       <button type="submit">Send Message</button>
   </form>
   ```

2. **Input IDs don't match:** Check all input IDs
   ```javascript
   // JavaScript expects these IDs:
   'name', 'email', 'message'
   ```

3. **Validation too strict:** Check validation logic in `initFormHandling()`
   ```javascript
   // Current: Requires all three fields
   if (!name || !email || !message) {
       alert('Please fill in all fields');
       return;  // Stops here if validation fails
   }
   ```

4. **No backend:** Currently logs to console only
   ```javascript
   // To send to backend, add fetch() call:
   fetch('your-backend-url', {
       method: 'POST',
       body: JSON.stringify({ name, email, message })
   });
   ```

---

### Issue 9: Visitor Counter Showing "—"

**Symptoms:**
- Counter displays "—" or "0"
- No number visible
- Network request fails

**File:** `js/main.js` → Lines 97-110

**Debugging Steps:**
```javascript
// Check API in console
fetch('https://api.countapi.xyz/hit/abhishek-mutthalkar/visits')
    .then(r => r.json())
    .then(d => console.log(d));

// Should show: { value: NUMBER }

// Check network in DevTools
// Network tab → XHR filter → Click countapi request
// Status should be 200, not 403/500
```

**Solutions:**
1. **No internet:** Check connectivity
   ```javascript
   navigator.onLine  // Should be true
   ```

2. **API rate limited:** Wait and retry
   ```javascript
   // Default limit: 100 hits per hour per IP
   // If blocked, try another browser or wait
   ```

3. **CORS blocked:** Check browser console for CORS error
   ```
   Access to XMLHttpRequest blocked by CORS policy
   ```
   **Solution:** Use CORS proxy or different API

4. **Element ID wrong:** Check HTML
   ```html
   <span id="visitorCount">0</span>
   ```

---

### Issue 10: Styles Not Loading (Site Looks Broken)

**Symptoms:**
- No colors/styling
- Site looks plain/unstyled
- CSS cascade not working

**File:** `css/styles.css`, `css/animations.css`

**Debugging Steps:**
```javascript
// Check CSS loaded in DevTools
// 1. Open DevTools → Network tab
// 2. Filter by "css"
// 3. Check both CSS files loaded (status 200)

// Check styles applied to element
// Right-click element → Inspect
// Look for CSS rules in Styles panel

// Check for CSS errors
// Open Console tab, look for CSS parse errors
```

**Solutions:**
1. **File path wrong:** Check in `index.html`
   ```html
   <!-- Should be exactly: -->
   <link rel="stylesheet" href="css/styles.css">
   <link rel="stylesheet" href="css/animations.css">
   ```

2. **Files don't exist:** Check directory structure
   ```bash
   # Verify files exist:
   # Portfolio/
   # ├── css/
   # │   ├── styles.css
   # │   └── animations.css
   ```

3. **CSS specificity conflict:** Check element styling
   ```css
   /* Higher specificity wins: */
   .element { color: red; }         /* Specificity: 10 */
   #element { color: blue; }       /* Specificity: 100 - wins! */
   ```

4. **Inline styles override:** Check HTML for style attributes
   ```html
   <!-- These override CSS: -->
   <div style="display: none !important;">  <!-- Most powerful -->
   ```

5. **Browser cache:** Force reload
   ```
   Ctrl+Shift+R (Windows/Linux)
   Cmd+Shift+R (Mac)
   ```

---

## 📋 Comprehensive Testing Checklist

### Desktop (1024px+)
- [ ] Navigation bar appears fixed at top
- [ ] Logo visible with icon
- [ ] Menu items horizontal and visible
- [ ] Hamburger menu hidden
- [ ] Hero section takes full height
- [ ] Three-column project grid
- [ ] Three-column certificate grid
- [ ] Sidebar ads visible
- [ ] Footer content aligned properly

### Tablet (768px - 1024px)
- [ ] Hamburger menu visible
- [ ] Navigation collapses to menu
- [ ] Hero text responsive
- [ ] Two-column project grid
- [ ] Two-column certificate grid
- [ ] Touch targets appropriately sized
- [ ] Form layout responsive

### Mobile (< 640px)
- [ ] Hamburger menu visible and functional
- [ ] Single column layouts
- [ ] Text readable without horizontal scroll
- [ ] Touch buttons at least 44x44 pixels
- [ ] Images responsive and fast loading
- [ ] Form input fields appropriately sized
- [ ] Footer stacks vertically

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium-based)
- [ ] Firefox (Mozilla)
- [ ] Safari (if possible)
- [ ] Mobile browsers (Chrome Android, Safari iOS)

### Feature Testing
- [ ] Typewriter animation works
- [ ] Count-up animations trigger
- [ ] Modal opens and closes
- [ ] Visitor counter displays
- [ ] Form validates and shows message
- [ ] Mobile menu opens/closes
- [ ] Smooth scroll on links
- [ ] Images load or show fallback
- [ ] All animations smooth at 60 FPS

---

## 🎯 Quick Debug Commands

```javascript
// In browser console:

// 1. Check all libraries loaded
console.log({
    THREE: typeof THREE,
    AOS: typeof AOS,
    Promise: typeof Promise
});

// 2. Check all required elements
console.log({
    typewriter: document.getElementById('typewriter'),
    navbar: document.getElementById('navbar'),
    certModal: document.getElementById('certModal'),
    hamburger: document.getElementById('hamburger'),
    contactForm: document.getElementById('contactForm')
});

// 3. Test visitor counter API
fetch('https://api.countapi.xyz/hit/abhishek-mutthalkar/visits')
    .then(r => r.json())
    .then(d => console.log('Visitor count:', d.value));

// 4. Check CSS loaded
document.styleSheets.length;  // Should be >= 4

// 5. Test animations
document.documentElement.style.setProperty('--color-primary', '#ff0000');  // Changes primary color

// 6. Performance metrics
console.log(performance.timing.loadEventEnd - performance.timing.navigationStart + 'ms');  // Load time

// 7. IntersectionObserver support
console.log('IntersectionObserver supported:', 'IntersectionObserver' in window);

// 8. WebGL support
console.log('WebGL supported:', !!document.createElement('canvas').getContext('webgl'));
```

---

## 📞 Getting Help

If issues persist:

1. **Check browser console** (F12 → Console tab)
2. **Check Network tab** for failed requests
3. **Check Elements/Inspector** for HTML structure
4. **Check Performance** tab for jank/slow animations
5. **Check Application** → Cookies → Check for storage issues

If all else fails, check file paths and ensure all files exist in correct directories!

---

**Last Updated:** June 13, 2026
**Portfolio Version:** 2.0 (Multi-file Edition)
**Supported Browsers:** Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
