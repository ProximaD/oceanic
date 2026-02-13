// Fish Elements
const fish1 = document.getElementById('fish1');
const fish2 = document.getElementById('fish2');
const fish3 = document.getElementById('fish3');
const bubblesContainer = document.getElementById('bubbles-container');

// Fish Data
const fishes = [
  {
    element: fish1,
    x: 200,
    y: 200,
    speed: 2,
    wobble: 0,
    wobbleSpeed: 0.05,
    depth: 1,
    baseY: 200
  },
  {
    element: fish2,
    x: 600,
    y: 350,
    speed: 1.5,
    wobble: 0,
    wobbleSpeed: 0.04,
    depth: 0.7,
    baseY: 350
  },
  {
    element: fish3,
    x: 400,
    y: 500,
    speed: 1.8,
    wobble: 0,
    wobbleSpeed: 0.06,
    depth: 1.2,
    baseY: 500
  }
];

// Mouse Position
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let mouseActive = false;

// Track mouse movement
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  mouseActive = true;
});

// Reset if mouse leaves
document.addEventListener('mouseleave', () => {
  mouseActive = false;
});

// Click to create bubbles
document.addEventListener('click', (e) => {
  createBubbleBurst(e.clientX, e.clientY);
});

// Animation Frame
let animationId;

function animate() {
  fishes.forEach((fish, index) => {
    // Calculate target position
    let targetX, targetY;
    
    if (mouseActive) {
      // Follow mouse with parallax based on depth
      const parallaxFactor = fish.depth;
      targetX = mouseX * parallaxFactor - 100;
      targetY = mouseY * parallaxFactor - 50;
    } else {
      // Automatic swimming pattern
      fish.wobble += fish.wobbleSpeed;
      targetX = window.innerWidth / 2 + Math.sin(fish.wobble) * 300;
      targetY = fish.baseY + Math.cos(fish.wobble * 0.7) * 80;
    }
    
    // Smooth movement (easing)
    const dx = targetX - fish.x;
    const dy = targetY - fish.y;
    
    fish.x += dx * 0.02 * fish.speed;
    fish.y += dy * 0.02 * fish.speed;
    
    // Calculate angle for fish rotation
    const angle = Math.atan2(dy, dx);
    const degrees = angle * (180 / Math.PI);
    
    // Flip fish based on direction
    let scaleX = dx > 0 ? 1 : -1;
    let rotation = dx > 0 ? degrees * 0.1 : (180 - degrees) * 0.1;
    
    // Apply transform with scale for fish size variation
    const baseScale = index === 0 ? 1 : index === 1 ? 0.8 : 1.1;
    fish.element.style.transform = `
      translate(${fish.x}px, ${fish.y}px) 
      scaleX(${scaleX * baseScale}) 
      scaleY(${baseScale})
      rotate(${rotation}deg)
    `;
    
    // Add vertical wobble for swimming effect
    const wobbleY = Math.sin(Date.now() * 0.003 + index) * 5;
    fish.element.style.top = wobbleY + 'px';
  });
  
  animationId = requestAnimationFrame(animate);
}

// Bubble Creation Functions
function createBubble(x, y) {
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  
  // Random size
  const size = Math.random() * 20 + 10; // 10-30px
  bubble.style.width = size + 'px';
  bubble.style.height = size + 'px';
  
  // Position
  bubble.style.left = x + 'px';
  bubble.style.bottom = (window.innerHeight - y) + 'px';
  
  // Random horizontal drift
  const drift = (Math.random() - 0.5) * 100;
  bubble.style.setProperty('--drift', drift + 'px');
  
  // Random duration
  const duration = Math.random() * 3 + 4; // 4-7 seconds
  bubble.style.animationDuration = duration + 's';
  
  bubblesContainer.appendChild(bubble);
  
  // Remove after animation
  setTimeout(() => {
    if (bubble.parentNode) {
      bubble.remove();
    }
  }, duration * 1000);
}

function createBubbleBurst(x, y) {
  // Create multiple bubbles
  const bubbleCount = Math.floor(Math.random() * 8) + 5; // 5-12 bubbles
  
  for (let i = 0; i < bubbleCount; i++) {
    setTimeout(() => {
      const offsetX = (Math.random() - 0.5) * 40;
      const offsetY = (Math.random() - 0.5) * 40;
      createBubble(x + offsetX, y + offsetY);
    }, i * 50); // Stagger creation
  }
}

// Automatic Random Bubbles
function createRandomBubble() {
  const x = Math.random() * window.innerWidth;
  const y = window.innerHeight - 100; // Near bottom
  createBubble(x, y);
  
  // Random interval for next bubble
  const nextBubble = Math.random() * 3000 + 1000; // 1-4 seconds
  setTimeout(createRandomBubble, nextBubble);
}

// Parallax Effect for Layers
const layers = {
  background: document.querySelector('.background-layer'),
  middle: document.querySelector('.middle-layer'),
  foreground: document.querySelector('.foreground-layer')
};

document.addEventListener('mousemove', (e) => {
  const xPercent = (e.clientX / window.innerWidth - 0.5) * 2;
  const yPercent = (e.clientY / window.innerHeight - 0.5) * 2;
  
  // Move background layers slightly based on mouse
  if (layers.background) {
    layers.background.style.transform = `translate(${xPercent * 10}px, ${yPercent * 10}px)`;
  }
  if (layers.middle) {
    layers.middle.style.transform = `translate(${xPercent * 20}px, ${yPercent * 20}px)`;
  }
  if (layers.foreground) {
    layers.foreground.style.transform = `translate(${xPercent * 30}px, ${yPercent * 30}px)`;
  }
});

// Start Animation
animate();

// Start random bubbles after a short delay
setTimeout(createRandomBubble, 2000);

// Initialize fish positions
fishes.forEach((fish) => {
  fish.element.style.left = fish.x + 'px';
  fish.element.style.top = fish.y + 'px';
});

// Window resize handler
window.addEventListener('resize', () => {
  // Adjust fish positions if needed
  fishes.forEach((fish) => {
    if (fish.x > window.innerWidth) {
      fish.x = window.innerWidth - 100;
    }
    if (fish.y > window.innerHeight) {
      fish.y = window.innerHeight - 100;
    }
  });
});

// Performance optimization: pause animation when tab not visible
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(animationId);
  } else {
    animate();
  }
});

console.log('🌊 Ocean Scene Loaded!');
console.log('🐠 Move your mouse to guide the fish');
console.log('💧 Click anywhere to create bubbles');