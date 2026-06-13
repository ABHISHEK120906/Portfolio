// ============================================
// 3D EFFECTS WITH THREE.JS
// ============================================

class ThreeDEffects {
    constructor() {
        this.canvas = document.getElementById('bgCanvas');
        if (!this.canvas) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setClearColor(0x000000, 0);
        
        this.camera.position.z = 5;
        
        this.particles = [];
        this.lines = [];
        this.mouse = { x: 0, y: 0 };
        
        this.init();
        this.animate();
        this.setupEventListeners();
    }

    init() {
        // Create particle geometry
        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        const particleCount = 100;

        for (let i = 0; i < particleCount; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 20;
            vertices.push(x, y, z);
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));

        const material = new THREE.PointsMaterial({
            size: 0.1,
            color: 0x7c3aed,
            sizeAttenuation: true,
            transparent: true,
            opacity: 0.6
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        // Create connecting lines
        const lineGeometry = new THREE.BufferGeometry();
        const lineVertices = [];

        for (let i = 0; i < Math.min(particleCount, 50); i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 20;
            lineVertices.push(x, y, z);
        }

        lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineVertices), 3));

        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x2563eb,
            linewidth: 1,
            transparent: true,
            opacity: 0.2
        });

        this.lines = new THREE.LineSegments(lineGeometry, lineMaterial);
        this.scene.add(this.lines);
    }

    setupEventListeners() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Rotate particles
        this.particles.rotation.x += 0.0001;
        this.particles.rotation.y += 0.0002;

        // Rotate lines
        this.lines.rotation.x -= 0.00005;
        this.lines.rotation.y -= 0.0001;

        // Interactive camera follow
        this.camera.position.x += (this.mouse.x * 0.5 - this.camera.position.x) * 0.05;
        this.camera.position.y += (this.mouse.y * 0.5 - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene.position);

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize 3D effects when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ThreeDEffects();
    });
} else {
    new ThreeDEffects();
}
