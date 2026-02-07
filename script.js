// --- Scene Switching Logic (Ek page se dusre par jaane ke liye) ---
function nextScene(sceneId) {
    // Sabhi scenes ko hide karo
    const scenes = document.querySelectorAll('.scene');
    scenes.forEach(scene => {
        scene.classList.remove('active');
    });

    // Jo scene chahiye usse show karo
    const next = document.getElementById(sceneId);
    if (next) {
        next.classList.add('active');
    }
}

// --- Falling Hearts Background Logic ---
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 60; // Kitne hearts chahiye background mein

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.speed = Math.random() * 2 + 1;
        this.size = Math.random() * 8 + 4;
        this.opacity = Math.random() * 0.5 + 0.3;
        // Red aur Pink colors ka mix
        this.color = `rgba(${Math.floor(Math.random() * 55 + 200)}, ${Math.floor(Math.random() * 50)}, ${Math.floor(Math.random() * 100)}, ${this.opacity})`;
    }

    update() {
        this.y += this.speed;
        if (this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        // Circle drawing for bokeh effect (Jo hearts jaisa lagta hai)
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Particles setup
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

animate();

// Screen size change hone par adjustment
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});