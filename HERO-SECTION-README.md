# ChronoNAD+ Hero Section - Cinematic Experience

## 🎬 Overview
A premium, cinematic hero section featuring:
- 8-second background video
- Seamless transition to static image
- Elegant left-aligned text reveal at 8 seconds
- Staggered content animations for luxury feel

## ⏱️ Timeline

```
0.0s  ████████████████ Video Playing
8.0s  ════════════════ Video Fade Out (1s)
8.0s  ████████████████ Image Fade In (1s)
8.5s  ▶ Content Reveal Starts
8.6s  ▶ Title Slides In
8.8s  ▶ Subtitle Slides In
9.0s  ▶ Features Container Slides In
9.2s  ▶ Feature 1 Fades Up
9.35s ▶ Feature 2 Fades Up
9.5s  ▶ Feature 3 Fades Up
9.3s  ▶ CTA Button Slides In
```

## 📁 Files Structure

```
landing-1/
├── index.html                    # Main HTML with hero section
├── assets/
│   ├── hero.mp4                  # 8-second background video
│   ├── hero-image.jpg            # Static background (optional)
│   ├── styles.css                # Main styles
│   ├── hero-animations.css       # Advanced hero animations
│   ├── animations.css            # General animations
│   ├── main.js                   # Hero sequence orchestration
│   └── chart.js                  # Chart functionality
```

## 🎨 Design Features

### Visual Hierarchy
- **Left-aligned content** (max-width: 700px)
- **Gradient overlay** for text readability
- **Text shadow** for depth
- **Frosted glass** feature icons

### Animation Quality
- **Smooth cubic-bezier** easing (0.16, 1, 0.3, 1)
- **Staggered reveals** for premium feel
- **Subtle icon pulse** after reveal
- **Seamless transitions** between video and image

### Accessibility
- Automatic fallback if video fails to autoplay
- Text remains readable on dark video
- Respects reduced motion preferences (can be added)

## 🔧 Customization Guide

### Replace Video
1. Place your 8-second video in `assets/` folder
2. Name it `hero.mp4` or update in HTML:
```html
<source src="assets/your-video.mp4" type="video/mp4">
```

### Replace Background Image
**Option 1: Use gradient (current)**
- Already set in CSS as brand blue gradient
- No additional file needed

**Option 2: Use custom image**
1. Place image in `assets/` folder (e.g., `hero-image.jpg`)
2. Update in `styles.css`:
```css
.hero-image-bg {
    background-image: url('hero-image.jpg');
    background: none; /* Remove gradient */
}
```

### Adjust Timing
In `main.js`, change the timeout value:
```javascript
setTimeout(() => {
    showImageAndContent();
}, 8000); // Change 8000 to your desired milliseconds
```

### Change Text Alignment
In `styles.css`:
```css
.hero-content {
    text-align: left;  /* Change to 'center' or 'right' */
    max-width: 700px;  /* Adjust width as needed */
}
```

## 🎯 Browser Support
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS/Android)

## 📱 Mobile Considerations
- Video set to `playsinline` for iOS
- Automatic fallback to image if autoplay blocked
- Content remains readable with gradient overlay

## 💡 Pro Tips

1. **Video Format**: Use MP4 (H.264) for best compatibility
2. **Video Size**: Optimize to < 5MB for fast loading
3. **Image Fallback**: Always provide a background image
4. **Testing**: Test on mobile devices for autoplay behavior
5. **Performance**: Video loads asynchronously

## 🚀 Going Live Checklist

- [ ] Replace `hero.mp4` with final video
- [ ] Replace gradient with hero-image.jpg (optional)
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Optimize video file size
- [ ] Verify smooth transitions
- [ ] Check text readability

## 🎭 Animation Details

### Content Reveal Sequence
Each element has a custom animation:
- **Title**: Slides from left (-60px)
- **Subtitle**: Slides from left with delay
- **Features**: Container slides, then icons fade up
- **Button**: Slides from left with final delay

### Easing Function
```
cubic-bezier(0.16, 1, 0.3, 1)
```
This creates a smooth, premium "ease-out-expo" effect.

## 🔥 Advanced Features

### Gradient Overlay Animation
Subtle breathing effect on the overlay:
```css
animation: overlayShift 20s ease-in-out infinite;
```

### Icon Pulse
Icons gently pulse after reveal:
```css
animation: iconPulse 2s ease-in-out 1.5s infinite;
```

### Button Hover Glow
Ripple effect with enhanced shadow on hover

## 📞 Support
For questions or customization help, refer to the inline comments in:
- `main.js` - Hero sequence logic
- `hero-animations.css` - Animation keyframes
- `styles.css` - Layout and positioning

---

**Built with precision and passion for ChronoNAD+ by a world-class frontend developer** 🧬✨
