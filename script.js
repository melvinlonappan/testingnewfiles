// Get the canvas and context
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Matrix Rain Effect
class MatrixRain {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        
        document.getElementById('matrixRain').appendChild(this.canvas);
        
        this.resize();
        this.init();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        this.characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.drops = [];
        this.fontSize = 14;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = 1;
        }
    }
    
    draw() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#0F0';
        this.ctx.font = this.fontSize + 'px monospace';
        
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.characters.charAt(Math.floor(Math.random() * this.characters.length));
            this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);
            
            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
    }
}

// Floating Elements
class FloatingElements {
    constructor() {
        this.container = document.getElementById('floatingElements');
        this.elements = ['★', '♦', '♠', '♣', '●', '◆', '■', '▲', '▼', '⚡', '💎', '🔥'];
        this.activeElements = [];
        this.init();
    }
    
    init() {
        for (let i = 0; i < 15; i++) {
            this.createElement();
        }
    }
    
    createElement() {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.textContent = this.elements[Math.floor(Math.random() * this.elements.length)];
        element.style.left = Math.random() * 100 + '%';
        element.style.top = Math.random() * 100 + '%';
        element.style.animationDelay = Math.random() * 6 + 's';
        element.style.animationDuration = (Math.random() * 3 + 3) + 's';
        
        this.container.appendChild(element);
        this.activeElements.push(element);
        
        // Remove and recreate element after animation
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
                this.activeElements = this.activeElements.filter(el => el !== element);
                this.createElement();
            }
        }, 6000);
    }
}

// Geometric Shapes
class GeometricShapes {
    constructor() {
        this.container = document.getElementById('geometricShapes');
        this.shapes = [];
        this.init();
    }
    
    init() {
        for (let i = 0; i < 8; i++) {
            this.createShape();
        }
    }
    
    createShape() {
        const shape = document.createElement('div');
        shape.className = 'shape';
        
        const size = Math.random() * 50 + 30;
        const x = Math.random() * (window.innerWidth - size);
        const y = Math.random() * (window.innerHeight - size);
        
        shape.style.width = size + 'px';
        shape.style.height = size + 'px';
        shape.style.left = x + 'px';
        shape.style.top = y + 'px';
        shape.style.animationDelay = Math.random() * 10 + 's';
        shape.style.animationDuration = (Math.random() * 5 + 5) + 's';
        
        // Random shape type
        const shapeTypes = ['square', 'circle', 'triangle'];
        const type = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
        
        if (type === 'circle') {
            shape.style.borderRadius = '50%';
        } else if (type === 'triangle') {
            shape.style.width = '0';
            shape.style.height = '0';
            shape.style.borderLeft = size/2 + 'px solid transparent';
            shape.style.borderRight = size/2 + 'px solid transparent';
            shape.style.borderBottom = size + 'px solid #00ff00';
            shape.style.border = 'none';
        }
        
        this.container.appendChild(shape);
        this.shapes.push(shape);
        
        // Remove and recreate shape after animation
        setTimeout(() => {
            if (shape.parentNode) {
                shape.parentNode.removeChild(shape);
                this.shapes = this.shapes.filter(s => s !== shape);
                this.createShape();
            }
        }, 10000);
    }
}

// Glitch Effect
class GlitchEffect {
    constructor() {
        this.title = document.querySelector('.title');
        this.subtitle = document.querySelector('.subtitle');
        this.init();
    }
    
    init() {
        setInterval(() => {
            if (Math.random() < 0.15) {
                this.glitch();
            }
        }, 2000);
    }
    
    glitch() {
        const originalText = this.title.textContent;
        const originalSubtitle = this.subtitle.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        let glitchCount = 0;
        const glitchInterval = setInterval(() => {
            const glitchedText = originalText.split('').map((char, index) => {
                if (Math.random() < 0.4) {
                    return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                }
                return char;
            }).join('');
            
            const glitchedSubtitle = originalSubtitle.split('').map((char, index) => {
                if (Math.random() < 0.3) {
                    return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                }
                return char;
            }).join('');
            
            this.title.textContent = glitchedText;
            this.subtitle.textContent = glitchedSubtitle;
            
            // Add visual glitch effect
            this.title.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
            this.subtitle.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
            
            glitchCount++;
            
            if (glitchCount > 8) {
                clearInterval(glitchInterval);
                this.title.textContent = originalText;
                this.subtitle.textContent = originalSubtitle;
                this.title.style.transform = '';
                this.subtitle.style.transform = '';
            }
        }, 40);
    }
}

// Particle System
class ParticleSystem {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '6';
        
        document.body.appendChild(this.canvas);
        
        this.particles = [];
        this.resize();
        this.init();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        for (let i = 0; i < 80; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                size: Math.random() * 4 + 2,
                life: Math.random() * 150 + 100
            });
        }
    }
    
    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;
            
            if (particle.life <= 0 || particle.x < 0 || particle.x > this.canvas.width || 
                particle.y < 0 || particle.y > this.canvas.height) {
                this.particles[index] = {
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    vx: (Math.random() - 0.5) * 2,
                    vy: (Math.random() - 0.5) * 2,
                    size: Math.random() * 3 + 1,
                    life: Math.random() * 100 + 50
                };
            }
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 255, 0, ${particle.life / 100})`;
            this.ctx.fill();
        });
    }
}

// Initialize all effects
let matrixRain, floatingElements, geometricShapes, glitchEffect, particleSystem;

function initAnimations() {
    matrixRain = new MatrixRain();
    floatingElements = new FloatingElements();
    geometricShapes = new GeometricShapes();
    glitchEffect = new GlitchEffect();
    particleSystem = new ParticleSystem();
    
    // Animation loop
    function animate() {
        matrixRain.draw();
        particleSystem.update();
        requestAnimationFrame(animate);
    }
    animate();
}

// Enter experience function
function enterExperience() {
    const button = document.querySelector('.enter-button');
    button.style.transform = 'scale(1.2)';
    button.style.boxShadow = '0 0 50px #ffff00';
    
    // Create transition effect
    const transition = document.createElement('div');
    transition.style.position = 'fixed';
    transition.style.top = '0';
    transition.style.left = '0';
    transition.style.width = '100%';
    transition.style.height = '100%';
    transition.style.background = 'linear-gradient(45deg, #00ff00, #ffff00, #00ff00)';
    transition.style.zIndex = '9999';
    transition.style.display = 'flex';
    transition.style.justifyContent = 'center';
    transition.style.alignItems = 'center';
    transition.style.fontSize = '3rem';
    transition.style.fontWeight = 'bold';
    transition.style.color = '#000';
    transition.style.fontFamily = 'Courier New, monospace';
    transition.textContent = 'ENTERING THE MATRIX...';
    transition.style.animation = 'matrixTransition 3s ease-in-out forwards';
    
    document.body.appendChild(transition);
    
    // Add transition keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes matrixTransition {
            0% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1.2); }
            100% { opacity: 0; transform: scale(2); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.removeChild(transition);
        document.head.removeChild(style);
        showMatrixExperience();
    }, 3000);
}

// Matrix Experience Page
function showMatrixExperience() {
    const container = document.querySelector('.container');
    container.innerHTML = `
        <div class="matrix-experience">
            <h1 class="matrix-title">WELCOME TO THE MATRIX</h1>
            <div class="matrix-content">
                <div class="matrix-section">
                    <h2>🎮 ANIMATION CONTROLS</h2>
                    <ul>
                        <li><strong>Spacebar:</strong> Trigger Glitch Effect</li>
                        <li><strong>Enter:</strong> Return to Main Menu</li>
                        <li><strong>Mouse:</strong> Control Floating Elements</li>
                        <li><strong>Click Corners:</strong> Special Animations</li>
                    </ul>
                </div>
                
                <div class="matrix-section">
                    <h2>✨ ACTIVE FEATURES</h2>
                    <ul>
                        <li>✅ Matrix Rain Effect</li>
                        <li>✅ Floating Elements</li>
                        <li>✅ Geometric Shapes</li>
                        <li>✅ Glitch Effects</li>
                        <li>✅ Particle System</li>
                        <li>✅ Scan Lines</li>
                        <li>✅ Corner Decorations</li>
                    </ul>
                </div>
                
                <div class="matrix-section">
                    <h2>🎯 INTERACTIVE ELEMENTS</h2>
                    <ul>
                        <li>🔲 Top Left: Matrix Explosion</li>
                        <li>🔲 Top Right: Digital Rain Burst</li>
                        <li>🔲 Bottom Left: Geometric Spiral</li>
                        <li>🔲 Bottom Right: Particle Fountain</li>
                    </ul>
                </div>
            </div>
            
            <button class="return-button" onclick="returnToMain()">RETURN TO MAIN MENU</button>
        </div>
    `;
    
    // Add styles for matrix experience
    const matrixStyles = document.createElement('style');
    matrixStyles.textContent = `
        .matrix-experience {
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .matrix-title {
            font-size: 3rem;
            color: #00ff00;
            text-shadow: 0 0 20px #00ff00;
            margin-bottom: 2rem;
            animation: matrixGlow 2s ease-in-out infinite alternate;
        }
        
        @keyframes matrixGlow {
            from { text-shadow: 0 0 20px #00ff00; }
            to { text-shadow: 0 0 30px #00ff00, 0 0 40px #00ff00; }
        }
        
        .matrix-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .matrix-section {
            background: rgba(0, 255, 0, 0.1);
            border: 2px solid #00ff00;
            padding: 1.5rem;
            border-radius: 10px;
            text-align: left;
        }
        
        .matrix-section h2 {
            color: #ffff00;
            margin-bottom: 1rem;
            font-size: 1.3rem;
        }
        
        .matrix-section ul {
            list-style: none;
            padding: 0;
        }
        
        .matrix-section li {
            margin: 0.5rem 0;
            color: #00ff00;
            font-size: 1rem;
        }
        
        .return-button {
            background: linear-gradient(45deg, #00ff00, #ffff00);
            border: none;
            padding: 15px 30px;
            font-size: 1.2rem;
            font-weight: bold;
            color: #000;
            cursor: pointer;
            border-radius: 5px;
            box-shadow: 0 0 20px #00ff00;
            animation: buttonGlow 2s ease-in-out infinite alternate;
            transition: all 0.3s ease;
        }
        
        .return-button:hover {
            transform: scale(1.1);
            box-shadow: 0 0 30px #ffff00;
        }
    `;
    document.head.appendChild(matrixStyles);
}

// Return to main menu
function returnToMain() {
    location.reload();
}

// Initialize when page loads
window.addEventListener('load', initAnimations);

// Add keyboard interactivity
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        // Check if we're in matrix experience or main menu
        const matrixExperience = document.querySelector('.matrix-experience');
        if (matrixExperience) {
            returnToMain();
        } else {
            enterExperience();
        }
    }
    
    if (event.key === ' ') {
        // Spacebar triggers glitch effect
        if (glitchEffect) {
            glitchEffect.glitch();
        }
    }
});

// Mouse movement effect
document.addEventListener('mousemove', (event) => {
    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;
    
    // Subtle parallax effect on floating elements
    document.querySelectorAll('.floating-element').forEach((element, index) => {
        const speed = (index % 3 + 1) * 0.5;
        element.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// Corner decoration click animations
document.addEventListener('DOMContentLoaded', () => {
    const corners = document.querySelectorAll('.corner-decoration');
    
    corners.forEach((corner, index) => {
        corner.style.cursor = 'pointer';
        corner.addEventListener('click', () => {
            triggerCornerAnimation(index);
        });
    });
});

function triggerCornerAnimation(cornerIndex) {
    const animations = [
        // Top Left - Matrix Explosion
        () => {
            const explosion = document.createElement('div');
            explosion.style.position = 'fixed';
            explosion.style.top = '20px';
            explosion.style.left = '20px';
            explosion.style.width = '50px';
            explosion.style.height = '50px';
            explosion.style.background = 'radial-gradient(circle, #00ff00, transparent)';
            explosion.style.borderRadius = '50%';
            explosion.style.zIndex = '1000';
            explosion.style.animation = 'explosion 1s ease-out forwards';
            
            document.body.appendChild(explosion);
            
            // Add explosion keyframes
            const style = document.createElement('style');
            style.textContent = `
                @keyframes explosion {
                    0% { transform: scale(0); opacity: 1; }
                    50% { transform: scale(3); opacity: 0.8; }
                    100% { transform: scale(5); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            setTimeout(() => {
                document.body.removeChild(explosion);
                document.head.removeChild(style);
            }, 1000);
        },
        
        // Top Right - Digital Rain Burst
        () => {
            const burst = document.createElement('div');
            burst.style.position = 'fixed';
            burst.style.top = '20px';
            burst.style.right = '20px';
            burst.style.width = '200px';
            burst.style.height = '200px';
            burst.style.zIndex = '1000';
            burst.style.overflow = 'hidden';
            
            for (let i = 0; i < 20; i++) {
                const drop = document.createElement('div');
                drop.style.position = 'absolute';
                drop.style.left = Math.random() * 200 + 'px';
                drop.style.top = '-20px';
                drop.style.color = '#00ff00';
                drop.style.fontSize = '20px';
                drop.style.fontFamily = 'monospace';
                drop.textContent = '01アイウエオ'[Math.floor(Math.random() * 10)];
                drop.style.animation = `dropDown 2s linear forwards`;
                drop.style.animationDelay = Math.random() * 0.5 + 's';
                
                burst.appendChild(drop);
            }
            
            document.body.appendChild(burst);
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes dropDown {
                    to { transform: translateY(300px); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            setTimeout(() => {
                document.body.removeChild(burst);
                document.head.removeChild(style);
            }, 2500);
        },
        
        // Bottom Left - Geometric Spiral
        () => {
            const spiral = document.createElement('div');
            spiral.style.position = 'fixed';
            spiral.style.bottom = '20px';
            spiral.style.left = '20px';
            spiral.style.width = '100px';
            spiral.style.height = '100px';
            spiral.style.zIndex = '1000';
            
            for (let i = 0; i < 8; i++) {
                const shape = document.createElement('div');
                shape.style.position = 'absolute';
                shape.style.width = '20px';
                shape.style.height = '20px';
                shape.style.border = '2px solid #00ff00';
                shape.style.left = '40px';
                shape.style.top = '40px';
                shape.style.animation = `spiralRotate 3s linear infinite`;
                shape.style.animationDelay = i * 0.2 + 's';
                
                spiral.appendChild(shape);
            }
            
            document.body.appendChild(spiral);
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes spiralRotate {
                    0% { transform: rotate(0deg) translateX(0) scale(1); opacity: 1; }
                    100% { transform: rotate(360deg) translateX(50px) scale(0); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            setTimeout(() => {
                document.body.removeChild(spiral);
                document.head.removeChild(style);
            }, 3000);
        },
        
        // Bottom Right - Particle Fountain
        () => {
            const fountain = document.createElement('div');
            fountain.style.position = 'fixed';
            fountain.style.bottom = '20px';
            fountain.style.right = '20px';
            fountain.style.width = '100px';
            fountain.style.height = '200px';
            fountain.style.zIndex = '1000';
            fountain.style.overflow = 'hidden';
            
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.bottom = '0';
                particle.style.left = '50px';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.backgroundColor = '#00ff00';
                particle.style.borderRadius = '50%';
                particle.style.animation = `fountainUp 2s ease-out forwards`;
                particle.style.animationDelay = i * 0.1 + 's';
                
                fountain.appendChild(particle);
            }
            
            document.body.appendChild(fountain);
            
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fountainUp {
                    0% { transform: translateY(0) scale(1); opacity: 1; }
                    50% { transform: translateY(-100px) scale(1.5); opacity: 0.8; }
                    100% { transform: translateY(-200px) scale(0); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            setTimeout(() => {
                document.body.removeChild(fountain);
                document.head.removeChild(style);
            }, 2500);
        }
    ];
    
    if (animations[cornerIndex]) {
        animations[cornerIndex]();
    }
} 