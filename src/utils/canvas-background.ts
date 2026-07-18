export class ParticleCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
  }> = [];
  private mouse = { x: 0, y: 0, active: false };
  private animationFrameId: number | null = null;
  private isDark: boolean = true;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get 2d context');
    this.ctx = context;
    
    this.resizeCanvas();
    this.initParticles();
    this.bindEvents();
    this.animate();
  }

  private resizeCanvas = () => {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.canvas.parentElement?.clientWidth ? this.canvas.parentElement.clientWidth * dpr : window.innerWidth * dpr;
    this.canvas.height = this.canvas.parentElement?.clientHeight ? this.canvas.parentElement.clientHeight * dpr : window.innerHeight * dpr;
    this.ctx.scale(dpr, dpr);
  };

  private initParticles() {
    const dpr = window.devicePixelRatio || 1;
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;
    const particleCount = Math.min(80, Math.floor((width * height) / 15000));
    
    this.particles = [];
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
      });
    }
  }

  private bindEvents() {
    window.addEventListener('resize', this.handleResize);
    
    const parent = this.canvas.parentElement || window;
    parent.addEventListener('mousemove', this.handleMouseMove as any);
    parent.addEventListener('mouseleave', this.handleMouseLeave);
  }

  private handleResize = () => {
    this.resizeCanvas();
    this.initParticles();
  };

  private handleMouseMove = (e: MouseEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
    this.mouse.active = true;
  };

  private handleMouseLeave = () => {
    this.mouse.active = false;
  };

  public setTheme(isDark: boolean) {
    this.isDark = isDark;
  }

  private animate = () => {
    const dpr = window.devicePixelRatio || 1;
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;

    this.ctx.clearRect(0, 0, width, height);

    // Particle color based on theme
    const color = this.isDark ? '255, 255, 255' : '170, 59, 255';
    const lineOpacityFactor = this.isDark ? 0.05 : 0.08;

    // Draw lines
    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];
      
      // Connection to mouse
      if (this.mouse.active) {
        const dx = p1.x - this.mouse.x;
        const dy = p1.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.15;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(${color}, ${alpha})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.stroke();
        }
      }

      // Connection to other particles
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          const alpha = (1 - dist / 100) * lineOpacityFactor;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(${color}, ${alpha})`;
          this.ctx.lineWidth = 0.4;
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }

    // Draw and update particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = this.isDark ? `rgba(255, 255, 255, ${0.15 + p.radius * 0.1})` : `rgba(170, 59, 255, ${0.15 + p.radius * 0.1})`;
      this.ctx.fill();

      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Wrap-around margins
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
    }

    this.animationFrameId = requestAnimationFrame(this.animate);
  };

  public destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    window.removeEventListener('resize', this.handleResize);
    const parent = this.canvas.parentElement || window;
    parent.removeEventListener('mousemove', this.handleMouseMove as any);
    parent.removeEventListener('mouseleave', this.handleMouseLeave);
  }
}
