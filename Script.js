const canvas = document.getElementById('galaxy');
const ctx = canvas.getContext('2d');

let particles = [];
const numParticles = 30; // Menos cantidad para que se distingan bien los emojis
const mouse = { x: null, y: null, radius: 120 };

function setupCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

class Bee {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 20 + 20; // Tamaño del emoji (entre 20px y 40px)
        this.baseX = this.x;
        this.baseY = this.y;
        this.angle = Math.random() * Math.PI * 2;
        this.velocity = Math.random() * 0.5 + 0.2; // Vuelo lento y romántico
        this.distanceFromMouse = 0;
    }

    draw() {
        ctx.save();
        ctx.font = `${this.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Dentro de la función draw() de la clase Bee:
ctx.shadowColor = "#ffaa00"; // Sombra dorada para las abejas
ctx.shadowBlur = 15;
        
        // Dibujamos el emoji
        ctx.fillText('🐝', this.x, this.y);
        ctx.restore();
    }

    update() {
        // Movimiento circular suave (como si revolotearan)
        this.x += Math.sin(this.angle) * 1.2;
        this.y += Math.cos(this.angle) * 0.8;
        this.angle += 0.02;

        // Interacción con el mouse
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
           
            this.x -= dx / 20;
            this.y -= dy / 20;
        }

        
        if (this.x < -50) this.x = canvas.width + 50;
        if (this.x > canvas.width + 50) this.x = -50;
        if (this.y < -50) this.y = canvas.height + 50;
        if (this.y > canvas.height + 50) this.y = -50;
    }
}

function init() {
    particles = [];
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Bee());
    }
}

function animate() {
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(bee => {
        bee.update();
        bee.draw();
    });
    
    requestAnimationFrame(animate);
}

setupCanvas();
init();
animate();

window.addEventListener('resize', () => {
    setupCanvas();
    init();
});

const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-control');
const musicIcon = document.getElementById('music-icon');

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicIcon.textContent = '⏸️'; // Cambia a icono de pausa
        musicBtn.classList.add('playing');
    } else {
        music.pause();
        musicIcon.textContent = '🎵'; // Cambia a icono de nota
        musicBtn.classList.remove('playing');
    }
});

// Opcional: Bajar un poco el volumen para que no sature
music.volume = 0.5;
