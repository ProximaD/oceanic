# 🌊 Oceanic

An immersive underwater animation featuring interactive fish, rising bubbles, swaying seaweed, and beautiful parallax scrolling effects. Built with pure vanilla JavaScript, HTML5, and CSS3.

![Ocean Scene Demo](demo.gif) <!-- Add your demo gif here -->

## ✨ Features

### 🐠 Interactive Fish
- Three fish swimming at different depths with parallax effect
- Fish follow your mouse cursor with smooth easing
- Realistic swimming animation with tail wagging and fin movement
- Automatic swimming patterns when mouse is idle
- Dynamic rotation based on swimming direction

### 💧 Bubble Physics
- Click anywhere to create bubble bursts (5-12 bubbles per click)
- Bubbles rise with realistic physics and horizontal drift
- Automatic random bubbles spawn from the ocean floor
- Varying sizes and speeds for natural effect
- Fade in/out animations

### 🌿 Environmental Effects
- Swaying seaweed and coral in multiple layers
- Parallax scrolling (background moves slower than foreground)
- Animated sun rays filtering through water
- Rippling water surface
- Realistic depth gradient (light blue → dark blue)

### 🎨 Visual Polish
- Smooth gradients simulating water depth
- Layer-based composition for depth perception
- Blur effects on distant elements
- Responsive design for all screen sizes
- Performance optimized with `requestAnimationFrame`

## 🎮 Demo

**[Live Demo](#)** <!-- Add your GitHub Pages link -->

### Controls:
- 🖱️ **Move Mouse** - Fish follow your cursor
- 🖱️ **Click** - Create bubble bursts
- ⌨️ **Leave Mouse** - Fish swim automatically

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No dependencies or build tools required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/parallax-ocean-scene.git
```

2. Navigate to the project directory:
```bash
cd parallax-ocean-scene
```

3. Open `index.html` in your browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

That's it! Pure vanilla JavaScript - no installation needed.

## 📁 Project Structure

```
parallax-ocean-scene/
│
├── index.html          # Scene structure and elements
├── styles.css          # All styling, animations, and effects
├── script.js           # Fish AI, bubble physics, interactions
└── README.md           # Project documentation
```

## 🛠️ How It Works

### Fish Swimming AI

The fish use smooth easing to follow the mouse cursor:

```javascript
// Easing formula for smooth movement
fish.x += (targetX - fish.x) * 0.02 * fish.speed;
fish.y += (targetY - fish.y) * 0.02 * fish.speed;

// Calculate swimming angle
const angle = Math.atan2(dy, dx);
const degrees = angle * (180 / Math.PI);
```

### Parallax Depth System

Each layer moves at different speeds based on depth:

```javascript
const parallaxFactor = fish.depth; // 0.7, 1.0, or 1.2
targetX = mouseX * parallaxFactor;
targetY = mouseY * parallaxFactor;
```

### Bubble Physics

Bubbles rise with CSS animations and random drift:

```javascript
// Random horizontal drift
const drift = (Math.random() - 0.5) * 100;
bubble.style.setProperty('--drift', drift + 'px');

// Variable rise speed
const duration = Math.random() * 3 + 4; // 4-7 seconds
```

### Organic Movement

Seaweed and fish use sine waves for natural motion:

```javascript
// Wobbling swimming pattern
fish.wobble += fish.wobbleSpeed;
targetX = centerX + Math.sin(fish.wobble) * 300;
targetY = baseY + Math.cos(fish.wobble * 0.7) * 80;
```

## 🎨 Customization Guide

### Change Fish Colors

In `styles.css`, modify the gradient values:

```css
.fish-body {
  background: linear-gradient(135deg, #ff9a56 0%, #ff6b35 100%);
}
```

### Adjust Fish Speed

In `script.js`, modify the speed property:

```javascript
fishes = [
  { speed: 2 },    // Faster fish
  { speed: 1.5 },  // Medium speed
  { speed: 1.8 }   // Custom speed
];
```

### Modify Ocean Depth Colors

In `styles.css`, change the background gradient:

```css
.ocean-container {
  background: linear-gradient(
    180deg,
    #4a90e2 0%,      /* Surface - light blue */
    #2c5f8d 30%,     /* Mid depth */
    #1a3d5c 60%,     /* Deep water */
    #0d1f2d 100%     /* Ocean floor - dark */
  );
}
```

### Add More Fish

In `index.html`, duplicate a fish element:

```html
<div class="fish fish4" id="fish4">
  <!-- Copy fish structure -->
</div>
```

Then add to `script.js`:

```javascript
const fish4 = document.getElementById('fish4');
fishes.push({
  element: fish4,
  x: 700,
  y: 250,
  speed: 2.2,
  // ... other properties
});
```

### Control Bubble Frequency

In `script.js`, adjust the random interval:

```javascript
// Change these values (in milliseconds)
const nextBubble = Math.random() * 3000 + 1000; // 1-4 seconds
```

## 📚 What I Learned

### JavaScript Concepts:
- **Animation Loops**: Using `requestAnimationFrame` for smooth 60fps
- **Easing Functions**: Creating natural motion with interpolation
- **Particle Systems**: Managing dynamic bubble creation/removal
- **Event Handling**: Mouse tracking and click interactions
- **Performance**: Tab visibility API to pause when inactive

### CSS Techniques:
- **Keyframe Animations**: Complex multi-stage animations
- **CSS Custom Properties**: Dynamic values with `--variables`
- **Gradients**: Radial and linear for depth and lighting
- **Transforms**: 3D-like effects with 2D transforms
- **Filters**: Blur and opacity for depth of field

### Mathematical Concepts:
- **Trigonometry**: `Math.sin()`, `Math.cos()` for organic movement
- **Angles**: `Math.atan2()` for rotation calculations
- **Interpolation**: Linear easing for smooth transitions
- **Random Distributions**: Creating natural variation

### Design Principles:
- **Parallax Scrolling**: Depth through layered movement
- **Color Theory**: Underwater atmosphere with gradients
- **Motion Design**: Timing and easing for realism
- **Visual Hierarchy**: Foreground/midground/background composition

## 🌟 Future Enhancements

- [ ] Add more fish species with unique behaviors
- [ ] Implement schooling behavior (fish swim in groups)
- [ ] Add predator fish that chases smaller fish
- [ ] Include jellyfish with tentacle physics
- [ ] Add ambient underwater sound effects
- [ ] Create day/night cycle with lighting changes
- [ ] Add treasure chest or shipwreck elements
- [ ] Implement touch controls for mobile
- [ [ Add particle effects for fish trails
- [ ] Create settings panel for customization

## 🎯 Portfolio Tips

### Showcase This Project By:
1. **Record a GIF** showing the interactions
2. **Write a blog post** explaining the parallax technique
3. **Create a video walkthrough** of the code
4. **Add to CodePen/CodeSandbox** for easy sharing
5. **Highlight specific techniques** in your resume

### Technical Talking Points:
- "Implemented parallax scrolling with depth-based mouse tracking"
- "Created particle system managing 50+ dynamic bubble elements"
- "Used trigonometry for realistic organic fish movement"
- "Optimized performance with requestAnimationFrame and visibility API"

## 🤝 Contributing

Contributions welcome! Ideas:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/JellyfishAnimation`)
3. Commit changes (`git commit -m 'Add jellyfish with tentacles'`)
4. Push to branch (`git push origin feature/JellyfishAnimation`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- GitHub: https://github.com/ProximaD
- Portfolio: https://sandralavenda.com/
- LinkedIn: https://www.linkedin.com/in/sandra-lavenda-7a2228174/

## 🙏 Acknowledgments

- Inspired by underwater documentaries and aquarium exhibits
- Parallax technique influenced by video game design
- Animation math from creative coding tutorials
- Community feedback from developer forums

## 📖 Learning Resources

Want to build similar projects? Check out:
- [The Nature of Code](https://natureofcode.com) - Particle systems & physics
- [Coding Math](https://www.youtube.com/user/codingmath) - Animation mathematics
- [CSS Tricks](https://css-tricks.com) - Advanced CSS techniques
- [JavaScript.info](https://javascript.info) - Modern JavaScript

## 🔧 Technical Stack

- **HTML5** - Semantic structure
- **CSS3** - Animations, gradients, transforms
- **Vanilla JavaScript** - No frameworks or libraries
- **requestAnimationFrame** - Smooth 60fps animation
- **CSS Custom Properties** - Dynamic styling

## 📊 Performance

- Runs at smooth 60 FPS on modern devices
- Pauses when tab is inactive (saves CPU)
- GPU-accelerated transforms for fish movement
- Efficient bubble cleanup prevents memory leaks
- Responsive design works on mobile and desktop

---

⭐ **If this project helped you learn, please give it a star!**

## 📸 Screenshots

---

Made with 🌊 and lots of ☕

**Dive into the code and make it your own!**
