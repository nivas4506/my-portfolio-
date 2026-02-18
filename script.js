// Portfolio 3D Website JavaScript
// Main application class to manage all 3D scenes and interactions

class Portfolio3D {
    constructor() {
        this.scenes = new Map();
        this.renderers = new Map();
        this.cameras = new Map();
        this.isMobile = window.innerWidth <= 768;
        this.isTablet = window.innerWidth <= 1024 && window.innerWidth > 768;

        // Device-based performance settings
        this.deviceSettings = this.getDevicePerformanceLevel();
        this.targetFPS = this.deviceSettings.fps;
        this.frameInterval = 1000 / this.targetFPS;
        this.lastFrameTime = 0;

        this.init();
    }

    getDevicePerformanceLevel() {
        const userAgent = navigator.userAgent.toLowerCase();
        const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
        const isTablet = /ipad|android/i.test(userAgent) && window.innerWidth >= 768;
        const memory = navigator.deviceMemory || 4; // Default to 4GB if not available
        const cores = navigator.hardwareConcurrency || 2; // Default to 2 cores

        // Determine performance level based on device characteristics
        if (isMobile && !isTablet) {
            return { fps: 25, quality: 'low' };      // Mobile phones: 25 FPS
        } else if (isTablet) {
            return { fps: 35, quality: 'medium' };   // Tablets: 35 FPS
        } else if (memory <= 4 || cores <= 2) {
            return { fps: 40, quality: 'medium' };   // Low-end laptops: 40 FPS
        } else {
            return { fps: 50, quality: 'high' };     // High-end devices: 50 FPS
        }
    }

    init() {
        this.setupNavigation();

        if (this.isMobile) {
            this.showFallbackUI();
        } else {
            try {
                this.initHeroScene();
                this.initAboutScene();
                this.initProjectScenes();
                this.initSkillsAnimations();
            } catch (error) {
                console.warn('3D initialization failed, using fallback UI:', error);
                this.showFallbackUI();
            }
        }

        this.initContactForm();
        this.initFooterEffects();
        this.setupScrollAnimations();
        this.handleResize();

        // Start animation loop
        this.animate();
    }

    showFallbackUI() {
        const hero3dBg = document.getElementById('hero-3d-bg');
        if (hero3dBg) {
            hero3dBg.classList.add('disabled');
        }

        const fallbackBg = document.getElementById('hero-fallback-bg');
        if (fallbackBg) {
            fallbackBg.classList.add('active');
        }
    }

    // Navigation functionality
    setupNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                hamburger.classList.toggle('active');
            });

            // Close menu when clicking on links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                });
            });
        }

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Hero Section 3D Background
    initHeroScene() {
        const container = document.getElementById('hero-3d-bg');
        if (!container || this.isMobile) return;

        try {
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(
                75,
                container.clientWidth / container.clientHeight,
                0.1,
                1000
            );

            const renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: true
            });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            // Store references
            this.scenes.set('hero', scene);
            this.renderers.set('hero', renderer);
            this.cameras.set('hero', camera);

            // Create animated background geometry
            const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
            const material = new THREE.MeshPhongMaterial({
                color: 0x0ea5e9,
                wireframe: true,
                transparent: true,
                opacity: 0.3
            });

            const torusKnot = new THREE.Mesh(geometry, material);
            scene.add(torusKnot);

            // Add floating particles with device-optimized count
            const particlesGeometry = new THREE.BufferGeometry();
            let particlesCount;
            switch (this.deviceSettings.quality) {
                case 'low': particlesCount = 30; break;
                case 'medium': particlesCount = 60; break;
                default: particlesCount = 100; break;
            }
            const positions = new Float32Array(particlesCount * 3);

            for (let i = 0; i < particlesCount * 3; i++) {
                positions[i] = (Math.random() - 0.5) * 50;
            }

            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            const particlesMaterial = new THREE.PointsMaterial({
                color: 0x38bdf8,
                size: 0.5,
                transparent: true,
                opacity: 0.6
            });

            const particles = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particles);

            // Lighting
            const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
            scene.add(ambientLight);

            const pointLight = new THREE.PointLight(0x0ea5e9, 1, 100);
            pointLight.position.set(10, 10, 10);
            scene.add(pointLight);

            // Position camera
            camera.position.z = 30;

            // Animation variables
            this.heroAnimation = {
                torusKnot,
                particles,
                time: 0
            };

            // Mouse interaction
            this.setupHeroInteraction(container, camera, torusKnot);
        } catch (error) {
            console.warn('Failed to initialize hero scene:', error);
            this.showFallbackUI();
        }
    }

    setupHeroInteraction(container, camera, torusKnot) {
        let mouseX = 0;
        let mouseY = 0;

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            // Update camera position based on mouse
            camera.position.x += (mouseX * 5 - camera.position.x) * 0.01;
            camera.position.y += (mouseY * 5 - camera.position.y) * 0.01;
            camera.lookAt(0, 0, 0);
        });
    }

    // About Section 3D Avatar
    // About Section 3D Avatar
    initAboutScene() {
        const container = document.getElementById('about-avatar-container');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        this.scenes.set('about', scene);
        this.renderers.set('about', renderer);
        this.cameras.set('about', camera);

        // Create avatar-like geometry (icosphere)
        const geometry = new THREE.IcosahedronGeometry(2, 0);
        const material = new THREE.MeshPhongMaterial({
            color: 0x0ea5e9,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        });

        const avatar = new THREE.Mesh(geometry, material);
        scene.add(avatar);

        // Add wireframe overlay
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            wireframe: true,
            transparent: true,
            opacity: 0.2
        });
        const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
        scene.add(wireframe);

        // Floating geometric elements
        const floatingGeometry = new THREE.OctahedronGeometry(0.5);
        const floatingMaterial = new THREE.MeshPhongMaterial({
            color: 0xf59e0b,
            transparent: true,
            opacity: 0.6
        });

        const floatingElements = [];
        for (let i = 0; i < 5; i++) {
            const element = new THREE.Mesh(floatingGeometry, floatingMaterial);
            element.position.set(
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10
            );
            floatingElements.push({
                mesh: element,
                speed: 0.01 + Math.random() * 0.02,
                radius: 3 + Math.random() * 2,
                angle: Math.random() * Math.PI * 2
            });
            scene.add(element);
        }

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        camera.position.z = 8;

        this.aboutAnimation = {
            avatar,
            wireframe,
            floatingElements,
            time: 0
        };
    }

    // Project 3D Previews
    initProjectScenes() {
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach((card, index) => {
            const container = card.querySelector('.project-preview');
            if (!container) return;

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(
                75,
                container.clientWidth / container.clientHeight,
                0.1,
                1000
            );

            const renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: true
            });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            this.scenes.set(`project-${index}`, scene);
            this.renderers.set(`project-${index}`, renderer);
            this.cameras.set(`project-${index}`, camera);

            let mesh;

            if (index === 0) {
                // Calculator (Phone)
                const geometry = new THREE.BoxGeometry(2, 4, 0.2);
                const material = new THREE.MeshPhongMaterial({
                    color: 0x1e1e1e,
                    transparent: true,
                    opacity: 0.9,
                    shininess: 100
                });
                mesh = new THREE.Mesh(geometry, material);

                const screenGeometry = new THREE.PlaneGeometry(1.8, 3.5);
                const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
                const screen = new THREE.Mesh(screenGeometry, screenMaterial);
                screen.position.z = 0.11;
                mesh.add(screen);
            } else if (index === 1) {
                // Clock (Cylinder)
                const geometry = new THREE.CylinderGeometry(2, 2, 0.2, 32);
                const material = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 50 });
                mesh = new THREE.Mesh(geometry, material);
                mesh.rotation.x = Math.PI / 2;

                const rim = new THREE.Mesh(
                    new THREE.TorusGeometry(2, 0.1, 16, 100),
                    new THREE.MeshBasicMaterial({ color: 0x333333 })
                );
                mesh.add(rim);

                // Hands
                const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, 0.05), new THREE.MeshBasicMaterial({ color: 0x000000 }));
                hourHand.position.set(0, 0.5, 0.15);
                mesh.add(hourHand);

                const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 0.05), new THREE.MeshBasicMaterial({ color: 0x000000 }));
                minHand.position.set(0.5, 0, 0.15);
                minHand.rotation.z = -Math.PI / 2;
                mesh.add(minHand);
            } else {
                // Jelly AI (Abstract Organic Shape)
                const geometry = new THREE.IcosahedronGeometry(1.5, 1);
                const material = new THREE.MeshPhongMaterial({
                    color: 0xff1493, // Deep Pink
                    transparent: true,
                    opacity: 0.6,
                    shininess: 100,
                    flatShading: true
                });
                mesh = new THREE.Mesh(geometry, material);

                // Add inner core
                const core = new THREE.Mesh(
                    new THREE.SphereGeometry(0.8, 16, 16),
                    new THREE.MeshBasicMaterial({ color: 0xff69b4, wireframe: true })
                );
                mesh.add(core);

                // Add orbiting particles
                for (let i = 0; i < 8; i++) {
                    const particle = new THREE.Mesh(
                        new THREE.BoxGeometry(0.2, 0.2, 0.2),
                        new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
                    );
                    const angle = (i / 8) * Math.PI * 2;
                    particle.position.set(
                        Math.cos(angle) * 2.5,
                        Math.sin(angle) * 2.5,
                        0
                    );
                    // Add custom animation property
                    particle.userData = { angle: angle, speed: 0.02 + Math.random() * 0.02 };
                    mesh.add(particle);
                }
            }

            scene.add(mesh);

            // Lighting
            const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
            scene.add(ambientLight);

            const pointLight = new THREE.PointLight(0xffffff, 1, 100);
            pointLight.position.set(10, 10, 10);
            scene.add(pointLight);

            camera.position.z = 6;

            this.scenes.get(`project-${index}`).userData = {
                mesh,
                rotationSpeed: 0.005,
                floatAmplitude: 0.2
            };
        });
    }

    // Skills Section 3D Animations
    initSkillsAnimations() {
        // Animate skill progress bars
        const skillProgressBars = document.querySelectorAll('.skill-progress');

        skillProgressBars.forEach((bar, index) => {
            const width = bar.dataset.width || '0';

            setTimeout(() => {
                bar.style.width = `${width}%`;
            }, index * 200);
        });

        // Create 3D skill representations
        const skillElements = ['skill-js', 'skill-react', 'skill-three', 'skill-node', 'skill-python', 'skill-mongo'];

        skillElements.forEach((skillId, index) => {
            const container = document.getElementById(skillId);
            if (!container) return;

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, 100 / 100, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

            renderer.setSize(40, 40);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            this.scenes.set(skillId, scene);
            this.renderers.set(skillId, renderer);
            this.cameras.set(skillId, camera);

            // Different shapes for different skills
            let geometry;
            const shapes = [
                new THREE.SphereGeometry(0.5, 8, 8),      // JavaScript
                new THREE.BoxGeometry(1, 1, 1),           // React
                new THREE.TorusGeometry(0.5, 0.2, 8, 16), // Three.js
                new THREE.CylinderGeometry(0.5, 0.5, 1),  // Node.js
                new THREE.ConeGeometry(0.5, 1, 8),        // Python
                new THREE.OctahedronGeometry(0.7)          // MongoDB
            ];

            geometry = shapes[index] || new THREE.SphereGeometry(0.5);

            const material = new THREE.MeshPhongMaterial({
                color: 0x0ea5e9,
                transparent: true,
                opacity: 0.7
            });

            const mesh = new THREE.Mesh(geometry, material);
            scene.add(mesh);

            // Lighting
            const light = new THREE.AmbientLight(0x404040, 0.8);
            scene.add(light);

            camera.position.z = 2;

            scene.userData = {
                mesh,
                rotationSpeed: 0.02,
                floatSpeed: 0.02
            };
        });
    }

    // Contact Form 3D Effects
    initContactForm() {
        const form = document.getElementById('contact-form');
        const submitBtn = form.querySelector('.btn-primary');
        const effectContainer = document.getElementById('submit-3d-effect');

        if (!form || !effectContainer) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Create 3D explosion effect
            this.createSubmitEffect(effectContainer);

            // Simulate form submission
            setTimeout(() => {
                alert('Thank you for your message! I\'ll get back to you soon.');
                form.reset();
            }, 1000);
        });

        // Add floating animation to form
        const formAnimation = {
            time: 0,
            amplitude: 2
        };

        this.contactAnimation = formAnimation;
    }

    createSubmitEffect(container) {
        // Clear previous effects
        container.innerHTML = '';

        // Create particle effect
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'submit-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #0ea5e9;
                border-radius: 50%;
                pointer-events: none;
                animation: particleFloat 1s ease-out forwards;
            `;

            // Random position and delay
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 0.5 + 's';

            container.appendChild(particle);

            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 1500);
        }

        // Add CSS for particle animation
        if (!document.querySelector('#particle-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-styles';
            style.textContent = `
                @keyframes particleFloat {
                    0% {
                        transform: scale(0) translateY(0);
                        opacity: 1;
                    }
                    50% {
                        transform: scale(1) translateY(-20px);
                        opacity: 0.8;
                    }
                    100% {
                        transform: scale(0) translateY(-40px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Footer 3D Effects
    initFooterEffects() {
        const socialLinks = document.querySelectorAll('.social-link');

        socialLinks.forEach((link, index) => {
            const containerId = link.id + '-3d';
            const container = document.getElementById(containerId);

            if (!container) return;

            link.addEventListener('mouseenter', () => {
                this.createSocialEffect(container, index);
            });
        });
    }

    createSocialEffect(container, index) {
        // Clear previous effect
        container.innerHTML = '';

        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border: 2px solid #0ea5e9;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: rippleExpand 0.6s ease-out forwards;
        `;

        container.appendChild(ripple);

        // Add ripple animation CSS if not exists
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes rippleExpand {
                    0% {
                        width: 0;
                        height: 0;
                        opacity: 1;
                    }
                    100% {
                        width: 60px;
                        height: 60px;
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Scroll Animations
    setupScrollAnimations() {
        // Counter animation for stats
        const animateCounter = (element, target) => {
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current);
            }, 20);
        };

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('stat-number')) {
                        const target = parseInt(entry.target.dataset.target);
                        animateCounter(entry.target, target);
                    }

                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.stat-number, .project-card, .skill-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Handle window resize
    handleResize() {
        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth <= 768;

            // Update all renderers
            this.renderers.forEach((renderer, key) => {
                const container = document.getElementById(key === 'hero' ? 'hero-3d-bg' :
                    key === 'about' ? 'about-avatar-container' :
                        key.startsWith('project') ? `[data-project="${key.split('-')[1]}"] .project-preview` :
                            `#${key}`);

                if (container) {
                    const rect = container.getBoundingClientRect();
                    renderer.setSize(rect.width, rect.height);

                    const camera = this.cameras.get(key);
                    if (camera) {
                        camera.aspect = rect.width / rect.height;
                        camera.updateProjectionMatrix();
                    }
                }
            });
        });
    }

    // Main animation loop with FPS limiting
    animate(currentTime = 0) {
        requestAnimationFrame((time) => this.animate(time));

        // FPS limiting for better performance on lower-end devices
        if (currentTime - this.lastFrameTime < this.frameInterval) {
            return; // Skip this frame
        }
        this.lastFrameTime = currentTime;

        // Performance-based animation speed adjustment
        const speedMultiplier = this.deviceSettings.quality === 'low' ? 0.7 :
            this.deviceSettings.quality === 'medium' ? 0.85 : 1;

        // Animate hero scene
        if (this.heroAnimation) {
            const { torusKnot, particles, time } = this.heroAnimation;

            torusKnot.rotation.x += 0.01 * speedMultiplier;
            torusKnot.rotation.y += 0.005 * speedMultiplier;

            particles.rotation.x += 0.001 * speedMultiplier;
            particles.rotation.y += 0.002 * speedMultiplier;

            this.heroAnimation.time += 0.01 * speedMultiplier;
        }

        // Animate about scene
        if (this.aboutAnimation) {
            const { avatar, wireframe, floatingElements, time } = this.aboutAnimation;

            avatar.rotation.x += 0.005 * speedMultiplier;
            avatar.rotation.y += 0.01 * speedMultiplier;

            wireframe.rotation.x -= 0.005 * speedMultiplier;
            wireframe.rotation.y -= 0.01 * speedMultiplier;

            // Animate floating elements (reduce complexity on low-end devices)
            if (this.deviceSettings.quality !== 'low') {
                floatingElements.forEach((element, index) => {
                    element.angle += element.speed * speedMultiplier;
                    element.mesh.position.x = Math.cos(element.angle) * element.radius;
                    element.mesh.position.y = Math.sin(element.angle * 0.7) * element.radius * 0.5;
                    element.mesh.rotation.x += 0.02 * speedMultiplier;
                    element.mesh.rotation.y += 0.01 * speedMultiplier;
                });
            }

            this.aboutAnimation.time += 0.01 * speedMultiplier;
        }

        // Animate project scenes
        this.scenes.forEach((scene, key) => {
            if (key.startsWith('project-') && scene.userData) {
                const { mesh, rotationSpeed, floatAmplitude } = scene.userData;
                mesh.rotation.x += rotationSpeed;
                mesh.rotation.y += rotationSpeed;
                mesh.position.y = Math.sin(Date.now() * 0.001) * floatAmplitude;

                // Extra animation for Jelly AI (index 2)
                if (key === 'project-2') {
                    mesh.children.forEach(child => {
                        if (child.userData && child.userData.angle !== undefined) {
                            child.userData.angle += child.userData.speed;
                            child.position.x = Math.cos(child.userData.angle) * 2.5;
                            child.position.y = Math.sin(child.userData.angle) * 2.5;
                            child.rotation.x += 0.05;
                            child.rotation.y += 0.05;
                        }
                    });
                }
            }
        });

        // Animate skill 3D elements
        this.scenes.forEach((scene, key) => {
            if (key.startsWith('skill-') && scene.userData) {
                const { mesh, rotationSpeed, floatSpeed } = scene.userData;
                mesh.rotation.x += rotationSpeed;
                mesh.rotation.y += rotationSpeed;
                mesh.position.y = Math.sin(Date.now() * floatSpeed) * 0.1;
            }
        });

        // Animate contact form
        if (this.contactAnimation) {
            const form = document.getElementById('contact-form');
            if (form) {
                form.style.transform = `translateY(${Math.sin(this.contactAnimation.time) * this.contactAnimation.amplitude}px)`;
                this.contactAnimation.time += 0.02;
            }
        }

        // Render all scenes
        this.renderers.forEach((renderer, key) => {
            const scene = this.scenes.get(key);
            const camera = this.cameras.get(key);

            if (scene && camera && renderer) {
                renderer.render(scene, camera);
            }
        });
    }
}

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio3D();
});

// Add some utility functions for performance monitoring
if (typeof window !== 'undefined') {
    window.Portfolio3D = Portfolio3D;
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Portfolio3D;
}