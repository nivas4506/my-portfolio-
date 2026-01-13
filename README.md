# B.V.S.Nivas - Full-Stack Developer & AI Specialist Portfolio

A modern, responsive portfolio website showcasing B.V.S.Nivas's expertise as a full-stack developer and AI specialist, featuring innovative software projects and cutting-edge web technologies.

## 🚀 Features

- **Professional Hero Section**: Dynamic animations showcasing full-stack development expertise
- **Featured Projects**: Three comprehensive software projects demonstrating technical proficiency
- **AI Integration Showcase**: Projects featuring Generative AI and machine learning capabilities
- **Skills Visualization**: Detailed technology stack with animated progress indicators
- **Responsive Design**: Optimized for all devices with modern UI/UX principles
- **Professional Contact System**: Streamlined communication with form validation
- **Social Integration**: Professional networking links and portfolio presence
- **Performance Optimized**: Fast loading and efficient resource management

## 📁 Project Structure

```
/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript and Three.js functionality
└── README.md           # This file
```

## 🎨 Customization Guide

### 1. Personal Information

Update the following in `index.html`:

```html
<!-- Hero Section -->
<h1 class="hero-title">
    <span class="title-main">Hi, I'm</span>
    <span class="title-name">Your Name</span>
</h1>
<p class="hero-subtitle">Your Professional Tagline</p>

<!-- About Section -->
<p class="about-bio">Your bio text here...</p>

<!-- Contact Information -->
<span>nivas@example.com</span>
```

### 2. Color Scheme

Modify CSS variables in `styles.css`:

```css
:root {
    --primary-color: #0ea5e9;      /* Main blue color */
    --primary-dark: #0284c7;       /* Darker blue */
    --primary-light: #38bdf8;      /* Lighter blue */
    --bg-primary: #0f172a;         /* Dark background */
    --text-primary: #f8fafc;       /* Light text */
}
```

### 3. Projects

Add or modify projects in the projects section:

```html
<div class="project-card" data-project="nlc-echo">
    <div class="project-preview" id="project-preview-2"></div>
    <div class="project-info">
        <h3 class="project-title">NLC Echo - Music App</h3>
        <p class="project-description">A modern music streaming application with intuitive user interface and seamless playback experience.</p>
        <div class="project-tech">
            <span class="tech-tag">React</span>
            <span class="tech-tag">Node.js</span>
            <span class="tech-tag">Web Audio API</span>
            <span class="tech-tag">Firebase</span>
        </div>
        <div class="project-links">
            <a href="https://nlc-echo-app-dev-web.vercel.app/" class="project-link">Live Demo</a>
            <a href="#" class="project-link">Source Code</a>
        </div>
    </div>
</div>
```

### 4. Skills

Update skills in the skills section:

```html
<div class="skill-item">
    <div class="skill-info">
        <span class="skill-name">Your Skill</span>
        <span class="skill-percentage">90%</span>
    </div>
    <div class="skill-bar">
        <div class="skill-progress" data-width="90"></div>
    </div>
</div>
```

### 5. Social Links

Update footer social links:

```html
<a href="https://github.com/yourusername" class="social-link">
    <span>GitHub</span>
</a>
```

## 🔧 Technical Customization

### 3D Elements (Where Applicable)

For projects that use 3D visualizations, modify the scene creation functions in `script.js`:

```javascript
// For project previews with 3D elements
const geometry = new THREE.BoxGeometry(3, 3, 3);
const material = new THREE.MeshPhongMaterial({
    color: 0x0ea5e9  // Brand color
});
```

### Adding Interactive Features

To enhance project previews with custom interactions:

```javascript
// Example for music app visualization
function createAudioVisualizer() {
    // Web Audio API integration
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    // Custom visualization logic
}
```

## 📱 Responsive Design

The website is fully responsive with:

- **Desktop**: Full 3D effects and animations
- **Tablet**: Reduced particle count and simplified animations
- **Mobile**: Essential 3D elements with touch-friendly interactions

## ⚡ Performance Optimizations

- Automatic particle reduction on mobile devices
- Efficient Three.js rendering with pixel ratio management
- CSS animations for non-critical elements
- Lazy loading of 3D scenes

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in a web browser
3. **Customize** the content with your information
4. **Update project details** in the featured projects section
5. **Deploy** to your hosting platform (e.g., Vercel, Netlify)

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📦 Dependencies

- **Three.js**: 3D graphics library (loaded via CDN)
- **Inter Font**: Modern typography (loaded via Google Fonts)

## 🔧 Development

To customize the portfolio:

1. Open the respective files:
   - `index.html` - Content and structure
   - `styles.css` - Styling and responsive design
   - `script.js` - Interactive features and animations
2. Featured projects include:
   - E-commerce Platform
   - NLC Echo Music App
   - AI Chat Application

## 📝 File Structure Details

### `index.html`
- Semantic HTML5 structure showcasing B.V.S.Nivas's full-stack expertise
- Professional branding and SEO optimization for AI specialist positioning
- Featured software projects demonstrating technical proficiency and AI integration
- Comprehensive contact system and responsive navigation

### `styles.css`
- CSS custom properties with brand colors
- Mobile-first responsive design
- Modern layout with CSS Grid and Flexbox
- Smooth animations and transitions

### `script.js`
- ES6+ JavaScript for interactive features
- Project preview animations
- Form validation and user interactions
- Mobile-responsive functionality

## 🎯 Best Practices

- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Performance**: Optimized 3D rendering and animations
- **SEO**: Semantic HTML and meta descriptions
- **Maintainability**: Modular code structure

## 🤝 Contributing

Feel free to fork this project and submit improvements!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Created with ❤️ using Three.js and modern web technologies**

# 1. Navigate to the portfolio directory
cd c:\Users\A\Downloads\my-portfolio--main\my-portfolio--main

# 2. Start the local server (choose ONE of these options):

# Option A: Using http-server (recommended - auto-opens browser)
npx -y http-server -p 8080 -o

# Option B: Using serve
npx -y serve .

# Option C: Using live-server (with auto-reload on file changes)
npx -y live-server --port=8080